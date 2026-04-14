export function spacesToHyphens( input: string): string {
  return input.replace(/\s+/g, '-');
}