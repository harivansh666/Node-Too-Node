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
    description: "run when a price goes above or below a threshold",
  },
];

// TriggerSheet Component
export const TriggerSheet = ({ onSelect }) => {
  const [selectedTrigger, setSelectedTrigger] = useState(null);
  const [isOpen, setIsOpen] = useState(true);

  const handleTriggerSelect = (triggerId) => {
    const trigger = TriggersData.find((t) => t.id === triggerId);
    if (trigger) {
      setSelectedTrigger(trigger);
    }
  };

  const handleCreate = () => {
    if (selectedTrigger) {
      onSelect(selectedTrigger);
      setIsOpen(false);
      setSelectedTrigger(null);
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="outline">Add Trigger</Button>
      </SheetTrigger>
      <SheetContent className="bg-white text-black w-[420px]">
        <SheetHeader>
          <SheetTitle>Select Trigger</SheetTitle>
          <SheetDescription>
            Choose a trigger type for your workflow
          </SheetDescription>
        </SheetHeader>

        <Select onValueChange={handleTriggerSelect}>
          <SelectTrigger className="w-[160px] ml-2 ">
            <SelectValue placeholder="Select trigger" />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              <SelectLabel>Triggers</SelectLabel>
              {TriggersData.map((item) => (
                <SelectItem key={item.id} value={item.id}>
                  {item.title}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>

        {selectedTrigger && (
          <div className="mt-2 p-3 bg-gray-50 rounded-md">
            <p className="text-sm text-gray-600">
              {selectedTrigger.description}
            </p>
          </div>
        )}

        <SheetFooter>
          <SheetClose asChild>
            <Button variant="outline">Cancel</Button>
          </SheetClose>
          <Button
            type="submit"
            onClick={handleCreate}
            disabled={!selectedTrigger}
          >
            Create Trigger
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
