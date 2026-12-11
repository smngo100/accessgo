"use client";

import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";

type BottomSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  heading: string;
  description: string;
  content: React.ReactNode;
};

export function BottomSheet({
  open,
  onOpenChange,
  heading,
  description,
  content,
}: BottomSheetProps) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange} showSwipeHandle>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{heading}</DrawerTitle>
          <DrawerDescription>{description}</DrawerDescription>
        </DrawerHeader>
        <div className="flex-1 p-8">
          <div className="rounded-2xl">{content}</div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
