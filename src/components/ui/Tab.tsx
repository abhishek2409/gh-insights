import clsx from "clsx";
import React, { Dispatch } from "react";

interface TabProps<T> {
  s: T;
  state: T;
  setState: Dispatch<React.SetStateAction<T>>;
}
export const Tab = <T extends string>({ s, state, setState }: TabProps<T>) => {
  return (
    <button
      onClick={() => setState(s)}
      className={clsx(`px-3 py-1.5 capitalize transition-colors duration-200`, {
        "bg-gray-900 text-white": state === s,
        "bg-white text-gray-600 hover:bg-gray-50": state !== s,
      })}
    >
      {s}
    </button>
  );
};
