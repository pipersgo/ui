import type { Meta, StoryObj } from '@storybook/react-vite';
import { SearchIcon, SearchXIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

import {
  Autocomplete,
  AutocompleteCollection,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteLabel,
  AutocompleteList,
  useAutocompleteAnchor,
} from '@repo/ui/components/ui/autocomplete';
import {
  Empty,
  EmptyContent,
  EmptyMedia,
  EmptyTitle,
} from '@repo/ui/components/ui/empty';
import { InputGroupAddon } from '@repo/ui/components/ui/input-group';
import { Spinner } from '@repo/ui/components/ui/spinner';

const groupedLanguages = [
  { label: 'Frontend', items: ['React', 'Vue', 'Svelte'] },
  { label: 'Backend', items: ['Node.js', 'Go', 'Rust'] },
] as const;

const countries = [
  'Argentina',
  'Australia',
  'Brazil',
  'Canada',
  'Denmark',
  'France',
  'Germany',
  'Japan',
  'Mexico',
  'United States',
] as const;

function GroupedAutocomplete() {
  const anchor = useAutocompleteAnchor();
  return (
    <Autocomplete items={groupedLanguages}>
      <AutocompleteInput
        className="w-xs"
        placeholder="Choose a language"
        anchor={anchor}
      />
      <AutocompleteContent anchor={anchor}>
        <AutocompleteEmpty>No language found.</AutocompleteEmpty>
        <AutocompleteList>
          {(group: { label: string; items: readonly string[] }) => (
            <AutocompleteGroup key={group.label} items={group.items}>
              <AutocompleteLabel>{group.label}</AutocompleteLabel>
              <AutocompleteCollection>
                {(language: string) => (
                  <AutocompleteItem key={language} value={language}>
                    {language}
                  </AutocompleteItem>
                )}
              </AutocompleteCollection>
            </AutocompleteGroup>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  );
}

function InlineAutocomplete() {
  return (
    <Autocomplete items={countries}>
      <AutocompleteInput
        className="w-xs"
        placeholder="Start typing a country"
        showTrigger={false}
      />
      <AutocompleteContent>
        <AutocompleteEmpty>
          <Empty>
            <EmptyMedia>
              <SearchXIcon />
            </EmptyMedia>
            <EmptyContent>
              <EmptyTitle>No country found.</EmptyTitle>
            </EmptyContent>
          </Empty>
        </AutocompleteEmpty>
        <AutocompleteList>
          {(country) => (
            <AutocompleteItem key={country} value={country}>
              {country}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  );
}

function AsyncSearchAutocomplete() {
  const [value, setValue] = useState('');
  const [results, setResults] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const anchor = useAutocompleteAnchor();

  useEffect(() => {
    const query = value.trim().toLowerCase();
    if (!query) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setResults([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    const timeout = window.setTimeout(() => {
      setResults(
        countries.filter((country) => country.toLowerCase().includes(query)),
      );
      setIsLoading(false);
    }, 500);

    return () => window.clearTimeout(timeout);
  }, [value]);

  return (
    <Autocomplete items={results} value={value} onValueChange={setValue}>
      <AutocompleteInput
        className="w-xs"
        placeholder="Search countries"
        showTrigger={false}
        anchor={anchor}
      >
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
      </AutocompleteInput>
      <AutocompleteContent anchor={anchor}>
        <AutocompleteEmpty>
          <Empty>
            <EmptyMedia className="h-12">
              {isLoading ? <Spinner /> : <SearchXIcon />}
            </EmptyMedia>
            <EmptyContent>
              <EmptyTitle>
                {isLoading ? 'Searching...' : 'No country found.'}
              </EmptyTitle>
            </EmptyContent>
          </Empty>
        </AutocompleteEmpty>
        <AutocompleteList>
          {(country) => (
            <AutocompleteItem key={country} value={country}>
              {country}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  );
}

const meta: Meta<typeof GroupedAutocomplete> = {
  component: GroupedAutocomplete,
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Inline: Story = {
  render: () => <InlineAutocomplete />,
};

export const Grouped: Story = {};

export const AsyncSearch: Story = {
  render: () => <AsyncSearchAutocomplete />,
};
