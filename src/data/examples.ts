import { signExamples } from './examples-signs';
import { foodExamples } from './examples-food';

/** [日文, romaji, 中文] */
export type ExampleSentence = [string, string, string];
export type ExampleMap = Record<string, ExampleSentence[]>;

/** Look up example sentences by the word as written (Item.jp). */
export function examplesFor(jp: string): ExampleSentence[] {
  return signExamples[jp] ?? foodExamples[jp] ?? [];
}
