
import { test } from '@playwright/test';

type AnyAsyncMethod = (
  this: any,
  ...args: any[]
) => Promise<any>;

function formatStepTitle(
  template: string,
  args: unknown[],
): string {
  return template.replace(/\{(\d+)\}/g, (_, index: string) => {
    const value = args[Number(index)];

    if (value === undefined || value === null) {
      return String(value);
    }

    if (typeof value === 'object') {
      return JSON.stringify(value);
    }

    return String(value);
  });
}

export function Step<This, Args extends unknown[], Return>(
  method: (this: This, ...args: Args) => Promise<Return>,
  context: ClassMethodDecoratorContext<
    This,
    (this: This, ...args: Args) => Promise<Return>
  >,
): (this: This, ...args: Args) => Promise<Return>;

export function Step(title?: string): <
  This,
  Args extends unknown[],
  Return
>(
  method: (this: This, ...args: Args) => Promise<Return>,
  context: ClassMethodDecoratorContext<
    This,
    (this: This, ...args: Args) => Promise<Return>
  >,
) => (this: This, ...args: Args) => Promise<Return>;

export function Step<This, Args extends unknown[], Return>(
  targetOrTitle?: string | AnyAsyncMethod,
  context?: ClassMethodDecoratorContext,
): AnyAsyncMethod | ((...args: any[]) => AnyAsyncMethod) {
  // @Step
  if (typeof targetOrTitle === 'function') {
    const method = targetOrTitle;
    const methodName = String(context?.name ?? method.name);

    return function (this: This, ...args: Args): Promise<Return> {
      return test.step(methodName, async () => {
        return await method.apply(this, args);
      }) as Promise<Return>;
    };
  }

  // @Step('Custom title')
  const title = targetOrTitle;

  return function (
    method: AnyAsyncMethod,
    decoratorContext: ClassMethodDecoratorContext,
  ): AnyAsyncMethod {
    const methodName = String(decoratorContext.name);

    return function (this: This, ...args: Args): Promise<Return> {
      const stepTitle = title
        ? formatStepTitle(title, args)
        : methodName;

      return test.step(stepTitle, async () => {
        return await method.apply(this, args);
      }) as Promise<Return>;
    };
  };
}
