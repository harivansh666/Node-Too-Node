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

import type { NodeKind } from "./CreateWorkflow";
import { useState } from "react";

type TriggersDataType = {
  id: string;
  type: "Action" | "Trigger";
  kind: string;
  description: string;
};

const TriggersData: TriggersDataType[] = [
  {
    id: "Action",
    type: "Action",
    kind: "Time-Trigger",
    description: "select a time",
  },
  {
    id: "Trigger",
    type: "Trigger",
    kind: "Price Trigger",
    description: "run when a price goes a above price and below tha price",
  },
];

export const TriggerSheet = ({
  onSelect,
}: {
  onSelect: (TriggersData: TriggersDataType) => void;
}) => {
  const [selectedTrigger, setselectedTrigger] = useState<TriggersDataType>({
    id: "",
    type: "Trigger",
    kind: "",
    description: "",
  });

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open</Button>
      </SheetTrigger>
      <SheetContent className="bg-white text-black w-[420px]">
        <SheetHeader>
          <SheetTitle>Select Trigger</SheetTitle>
          <SheetDescription>
            Select Trigger type bro{" "}
            <Select
              value={selectedTrigger.id}
              onValueChange={(value) => {
                const selected = TriggersData.find((el) => el.id === value);
                if (selected) {
                  setselectedTrigger(selected);
                }
              }}
            >
              <SelectTrigger className="w-[170px]">
                <SelectValue placeholder="Select trigger" />
              </SelectTrigger>

              <SelectContent className="top-18">
                <SelectGroup>
                  <SelectLabel>Triggers</SelectLabel>

                  {TriggersData.map((el) => (
                    <SelectItem key={el.id} value={el.id}>
                      {el.kind}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </SheetDescription>
        </SheetHeader>

        <SheetFooter>
          <Button
            onClick={() => {
              console.log("STATE:", selectedTrigger);
              onSelect(selectedTrigger);
            }}
            type="submit"
          >
            Save changes
          </Button>
          <SheetClose asChild>
            <Button variant="outline">Close</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
