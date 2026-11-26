import { useState, type FormEvent } from 'react'
import { Search } from 'lucide-react'
import { Input } from '../../../components/ui/Input/Input'
import { Button } from '../../../components/ui/Button/Button'
import { useWorkspace } from '../../../hooks/useWorkspace'
import { useBranches } from '../hooks/useBranches'

export function BrandSearch() {
  const { selectedBrand, setSelectedBrand } = useWorkspace()
  const { isFetching, isError, refetch } = useBranches(selectedBrand)

  const [brandInput, setBrandInput] = useState(selectedBrand ?? '')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const brand = brandInput.trim()

    if (!brand || isFetching) {
      return
    }

    if (brand === selectedBrand) {
      void refetch()
      return
    }

    setSelectedBrand(brand)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <Input
        label="Brand"
        placeholder="Search for a brand..."
        leadingIcon={<Search size={16} />}
        value={brandInput}
        onChange={(event) => setBrandInput(event.target.value)}
      />

      <Button
        type="submit"
        className="w-full"
        disabled={!brandInput.trim()}
        isLoading={isFetching}
      >
        {isFetching ? 'Searching branches...' : 'Search branches'}
      </Button>

      {isError && (
        <p role="alert" className="text-xs text-danger">
          Unable to load branches. Please try again.
        </p>
      )}
    </form>
  )
}
