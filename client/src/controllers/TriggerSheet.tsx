import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
  SelectGroup,
} from "@/components/ui/select";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import type { NodeKind, nodeMetaData } from "./CreateWorkflow";
import { useState } from "react";

const TriggersData = [
  {
    id: "timer",
    title: "Timer",
    description: "select a time",
  },
  {
    id: "price",
    title: "Price Trigger",
    description: "run when a price goes a above price and below tha price",
  },
];

export const TriggerSheet = ({
  onSelect,
}: {
  onSelect: (kind: NodeKind, metaData: nodeMetaData) => void;
}) => {
  const [metaDataState, setMetaDataState] = useState({});

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open</Button>
      </SheetTrigger>
      <SheetContent
        className="bg-white text-black w-[420px]
      "
      >
        <SheetHeader>
          <SheetTitle>Select Trigger</SheetTitle>
          <SheetDescription>
            Select Trigger type bro{" "}
            <Select>
              <SelectTrigger className="w-[170px]">
                <SelectValue placeholder="Select trigger" />
              </SelectTrigger>

              <SelectContent className="top-18">
                <SelectGroup>
                  <SelectLabel>Triggers</SelectLabel>

                  {TriggersData.map((el) => (
                    <SelectItem
                      key={el.id}
                      value={el.id}
                      onClick={() => onSelect("trigger", metaDataState)}
                    >
                      {el.title}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </SheetDescription>
        </SheetHeader>

        <SheetFooter>
          <Button type="submit">Save changes</Button>
          <SheetClose asChild>
            <Button variant="outline">Close</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
