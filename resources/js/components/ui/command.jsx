import * as React from 'react';
import { Command as CommandPrimitive } from 'cmdk';
import { cn } from '@/lib/utils';

function Command({ className, ...props }) {
  return (
    <CommandPrimitive
      data-slot="command"
      className={cn('flex h-full w-full flex-col overflow-hidden rounded-xl bg-card text-foreground', className)}
      {...props}
    />
  );
}

function CommandInput({ className, ...props }) {
  return (
    <div data-slot="command-input-wrapper" className="flex items-center gap-2 border-b border-border px-3">
      <CommandPrimitive.Input
        data-slot="command-input"
        className={cn('flex h-11 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground', className)}
        {...props}
      />
    </div>
  );
}

function CommandList({ className, ...props }) {
  return <CommandPrimitive.List data-slot="command-list" className={cn('max-h-80 overflow-y-auto p-2', className)} {...props} />;
}

function CommandEmpty({ className, ...props }) {
  return <CommandPrimitive.Empty data-slot="command-empty" className={cn('py-6 text-center text-sm text-muted-foreground', className)} {...props} />;
}

function CommandGroup({ className, ...props }) {
  return <CommandPrimitive.Group data-slot="command-group" className={cn('text-xs font-semibold uppercase tracking-wide text-muted-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5', className)} {...props} />;
}

function CommandItem({ className, ...props }) {
  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(
        'flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-foreground aria-selected:bg-accent aria-selected:text-accent-foreground',
        className
      )}
      {...props}
    />
  );
}

function CommandDialog({ open, onOpenChange, children }) {
  return (
    <DialogShell open={open} onOpenChange={onOpenChange}>
      <Command className="[&_[cmdk-input-wrapper]]:border-b-0">{children}</Command>
    </DialogShell>
  );
}

import { Dialog, DialogContent } from '@/components/ui/dialog';
function DialogShell({ open, onOpenChange, children }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md p-0 overflow-hidden gap-0">{children}</DialogContent>
    </Dialog>
  );
}

export { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem, CommandDialog };
