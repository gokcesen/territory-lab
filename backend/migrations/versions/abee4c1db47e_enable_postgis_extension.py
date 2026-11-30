"""enable postgis extension

Revision ID: abee4c1db47e
Revises:
Create Date: 2026-11-30 21:01:52.899542
"""

from typing import Sequence, Union

from alembic import op


revision: str = "abee4c1db47e"
down_revision: Union[str, Sequence[str], None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Enable the PostGIS extension."""
    op.execute("CREATE EXTENSION IF NOT EXISTS postgis")


def downgrade() -> None:
    """Preserve the shared PostGIS extension."""
    pass
