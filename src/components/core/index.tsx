import { cn } from "@/constants";
import type { CoreComponentsProps } from "@/types";

export const Column = (props: Readonly<CoreComponentsProps>) => {
  const { children, classNames, onClick, id, elementRef } = props;
  return (
    <div
      className={cn(
        "relative flex flex-col justify-start items-start transition duration-300 ease-in-out",
        classNames,
      )}
      id={id}
      ref={elementRef}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export const Row = (props: Readonly<CoreComponentsProps>) => {
  const { children, classNames, onClick, id, elementRef } = props;
  return (
    <div
      className={cn(
        "relative flex flex-row justify-start items-start transition duration-300 ease-in-out",
        classNames,
      )}
      id={id}
      ref={elementRef}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export const GridBox = (props: Readonly<CoreComponentsProps>) => {
  const { children, classNames, onClick, id, elementRef } = props;
  return (
    <div
      className={cn(
        "relative w-full grid grid-cols-1 sm:grid-cols-2 gap-4 transition duration-300 ease-in-out",
        classNames,
      )}
      id={id}
      ref={elementRef}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export const ResponsiveBox = (props: Readonly<CoreComponentsProps>) => {
  const { children, classNames, id, elementRef, onClick } = props;
  return (
    <div
      className={cn(
        "relative flex flex-col justify-start items-start w-full h-auto p-0 mx-auto my-0 overflow-hidden transition duration-300 ease-in-out",
        classNames,
      )}
      id={id}
      ref={elementRef}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export const ConstrainedBox = (props: Readonly<CoreComponentsProps>) => {
  const { children, classNames, onClick, id, elementRef } = props;
  return (
    <div
      className={cn(
        "relative flex flex-col justify-start items-start w-full constrained-width p-0 mx-auto my-0 overflow-hidden transition duration-300 ease-in-out drop_in",
        classNames,
      )}
      id={id}
      ref={elementRef}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export const PageBox = (props: Readonly<CoreComponentsProps>) => {
  const { children, classNames } = props;
  return (
    <div
      className={cn(
        "relative flex flex-col justify-start items-start w-screen max-w-full p-0 m-0 overflow-hidden transition duration-300 ease-in-out",
        classNames,
      )}
    >
      {children}
    </div>
  );
};

export const SectionTitle = ({
  children,
}: Readonly<{
  children: string;
}>) => {
  return (
    <p className="text-center mx-auto text-3xl/6 md:text-4xl/6 font-bold">
      {children}
    </p>
  );
};

export const CardBox = (props: Readonly<CoreComponentsProps>) => {
  const { children, classNames, onClick, id, elementRef } = props;
  return (
    <div
      id={id}
      onClick={onClick}
      ref={elementRef}
      className={cn(
        "relative w-full flex flex-col justify-start items-start duration-500 border rounded-[var(--borderRadius)] hover:bg-zinc-800/10 hover:border-zinc-400/50 border-zinc-600 overflow-hidden group",
        classNames,
      )}
    >
      {children}
    </div>
  );
};
