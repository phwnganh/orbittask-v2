import { useDropdown } from "@/shared/components/dropdown/Dropdown.tsx";
import type { ReactElement } from "react";

type DropdownTriggerProps<T extends HTMLElement> = {
  children: (
    props: React.HTMLAttributes<T> & {
      ref?: React.Ref<T>;
    },
  ) => ReactElement;
};

const DropdownTrigger = <T extends HTMLElement>({
  children,
}: DropdownTriggerProps<T>) => {
  const { refs, getReferenceProps } = useDropdown();

  const referenceProps = getReferenceProps({
    ref: refs.setReference,
  });

  return children(
    referenceProps as React.HTMLAttributes<T> & { ref?: React.Ref<T> },
  );
};

export default DropdownTrigger;
