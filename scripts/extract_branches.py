import json
from collections import Counter
from pathlib import Path

import osmium


ROOT_DIR = Path(__file__).resolve().parents[1]
INPUT_FILE = ROOT_DIR / "scripts/data/berlin-latest.osm.pbf"
OUTPUT_FILE = ROOT_DIR / "frontend/src/data/berlinBranches.json"

TARGET_BRANDS = {
    "ikea": "IKEA",
    "zara": "Zara",
    "mcdonald's": "McDonald's",
    "starbucks": "Starbucks",
    "espresso house": "Espresso House",
    "dm": "dm",
}


class BranchExtractor(osmium.SimpleHandler):
    def __init__(self):
        super().__init__()
        self.branches = []

    def get_brand(self, tags):
        for key in ("brand", "name"):
            value = tags.get(key, "").strip().casefold()

            if value in TARGET_BRANDS:
                return TARGET_BRANDS[value]

        return None

    def add_branch(self, element_type, element_id, tags, lat, lon):
        brand = self.get_brand(tags)

        if not brand:
            return

        if any(
            tags.get(f"{status}:{category}")
            for status in ("disused", "abandoned", "closed")
            for category in ("shop", "amenity")
        ):
            return

        category = tags.get("shop") or tags.get("amenity")

        if not category:
            return

        address = " ".join(
            value
            for key in (
                "addr:street",
                "addr:housenumber",
                "addr:postcode",
                "addr:city",
            )
            if (value := tags.get(key))
        )

        branch = {
            "id": f"{element_type}-{element_id}",
            "name": tags.get("name") or brand,
            "brand": brand,
            "category": category,
            "location": {
                "latitude": lat,
                "longitude": lon,
            },
        }

        if address:
            branch["address"] = address

        self.branches.append(branch)

    def node(self, node):
        if not self.get_brand(node.tags):
            return

        if node.location.valid():
            self.add_branch(
                "node",
                node.id,
                node.tags,
                node.location.lat,
                node.location.lon,
            )

    def way(self, way):
        if not self.get_brand(way.tags):
            return

        coordinates = [
            (node.location.lat, node.location.lon)
            for node in way.nodes
            if node.location.valid()
        ]

        if not coordinates:
            return

        latitudes, longitudes = zip(*coordinates)

        latitude = (min(latitudes) + max(latitudes)) / 2
        longitude = (min(longitudes) + max(longitudes)) / 2

        self.add_branch(
            "way",
            way.id,
            way.tags,
            latitude,
            longitude,
        )


def main():
    print("Extracting branch data...")

    extractor = BranchExtractor()
    extractor.apply_file(str(INPUT_FILE), locations=True)

    branches = sorted(
        extractor.branches,
        key=lambda branch: (branch["brand"], branch["id"]),
    )

    if not branches:
        raise RuntimeError("No matching branches found.")

    OUTPUT_FILE.parent.mkdir(parents=True, exist_ok=True)

    OUTPUT_FILE.write_text(
        json.dumps(branches, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )

    counts = Counter(branch["brand"] for branch in branches)

    print("\nExtraction summary")
    print("-" * 30)

    for brand in TARGET_BRANDS.values():
        print(f"{brand}: {counts[brand]}")

    print(f"\nTotal records: {len(branches)}")
    print(f"Output: {OUTPUT_FILE}")


if __name__ == "__main__":
    main()
    