export const $ = <T extends Element = Element>(
  selector: string,
  scope: ParentNode = document
): T | null => scope.querySelector<T>(selector)

export const $$ = <T extends Element = Element>(
  selector: string,
  scope: ParentNode = document
): T[] => Array.from(scope.querySelectorAll<T>(selector))
