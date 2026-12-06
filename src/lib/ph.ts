// Marks text of the form "[CONFIRM ...]" or "[BIO NEEDED]" so it renders as a visible placeholder.
export const isPlaceholder = (s: string | null | undefined) => !s || /\[(CONFIRM|BIO NEEDED|[A-Z ]+NEEDED)/.test(s);
