import { useState } from "react";
import { Bold, Inbox, Info, Italic, Plus, Search, Underline } from "lucide-react";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@cocodes/design-web/ui/alert";
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@cocodes/design-web/ui/alert-dialog";
import { Avatar, AvatarFallback } from "@cocodes/design-web/ui/avatar";
import { Badge } from "@cocodes/design-web/ui/badge";
import { Button } from "@cocodes/design-web/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from "@cocodes/design-web/ui/card";
import { Checkbox } from "@cocodes/design-web/ui/checkbox";
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from "@cocodes/design-web/ui/dialog";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@cocodes/design-web/ui/empty";
import { Field, FieldDescription, FieldError, FieldLabel } from "@cocodes/design-web/ui/field";
import { Input } from "@cocodes/design-web/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@cocodes/design-web/ui/input-group";
import { Kbd, KbdGroup } from "@cocodes/design-web/ui/kbd";
import { Label } from "@cocodes/design-web/ui/label";
import {
  Menu,
  MenuCheckboxItem,
  MenuGroupLabel,
  MenuItem,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubPopup,
  MenuSubTrigger,
  MenuTrigger,
} from "@cocodes/design-web/ui/menu";
import {
  Popover,
  PopoverClose,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from "@cocodes/design-web/ui/popover";
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@cocodes/design-web/ui/select";
import { Separator } from "@cocodes/design-web/ui/separator";
import { Skeleton } from "@cocodes/design-web/ui/skeleton";
import { Spinner } from "@cocodes/design-web/ui/spinner";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@cocodes/design-web/ui/tabs";
import { Textarea } from "@cocodes/design-web/ui/textarea";
import { Toggle } from "@cocodes/design-web/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@cocodes/design-web/ui/toggle-group";
import { Tooltip, TooltipPopup, TooltipTrigger } from "@cocodes/design-web/ui/tooltip";
import { Example, Section, type SectionLink } from "./section";

export const componentSections: SectionLink[] = [
  { id: "buttons", title: "Buttons" },
  { id: "forms", title: "Forms" },
  { id: "selection", title: "Selection controls" },
  { id: "navigation", title: "Tabs" },
  { id: "overlays", title: "Overlays" },
  { id: "feedback", title: "Feedback" },
  { id: "surfaces", title: "Surfaces" },
];

const buttonVariants = [
  "default",
  "outline",
  "secondary",
  "ghost",
  "destructive",
  "destructive-outline",
  "link",
] as const;
const buttonSizes = ["xs", "sm", "default", "lg", "xl"] as const;
const statusVariants = ["default", "info", "success", "warning", "error"] as const;
const badgeVariants = [
  "default",
  "secondary",
  "outline",
  "destructive",
  "info",
  "success",
  "warning",
] as const;

export function Components() {
  return (
    <>
      <Section {...componentSections[0]!}>
        <Example label="Variants">
          <div className="flex flex-wrap gap-3">
            {buttonVariants.map((variant) => (
              <Button key={variant} variant={variant}>
                {variant}
              </Button>
            ))}
          </div>
        </Example>
        <Example label="Sizes">
          <div className="flex flex-wrap items-center gap-3">
            {buttonSizes.map((size) => (
              <Button key={size} size={size}>
                Size {size}
              </Button>
            ))}
            <Button size="icon" aria-label="Create repository">
              <Plus />
            </Button>
          </div>
        </Example>
        <Example label="States">
          <div className="flex flex-wrap gap-3">
            <Button loading>Saving</Button>
            <Button disabled>Disabled</Button>
            <Button variant="outline" aria-pressed="true">
              Pressed
            </Button>
            <Button title="Shows a tooltip on hover">With hint</Button>
          </div>
        </Example>
      </Section>

      <Section {...componentSections[1]!}>
        <div className="grid gap-6 lg:grid-cols-2">
          <Example label="Inputs">
            <div className="grid gap-3">
              <Label htmlFor="repo-name">Repository name</Label>
              <Input id="repo-name" placeholder="signal" />
              <Label htmlFor="repo-disabled">Disabled</Label>
              <Input id="repo-disabled" disabled value="Read only" />
              <Label htmlFor="repo-small">Small</Label>
              <Input id="repo-small" size="sm" placeholder="Small input" />
            </div>
          </Example>
          <Example label="Fields and validation">
            <div className="grid gap-4">
              <Field>
                <FieldLabel>Display name</FieldLabel>
                <Input defaultValue="Alex" />
                <FieldDescription>This name appears on your profile.</FieldDescription>
              </Field>
              <Field invalid>
                <FieldLabel>Repository name</FieldLabel>
                <Input defaultValue="taken" />
                <FieldError match>Choose a different repository name.</FieldError>
              </Field>
            </div>
          </Example>
          <Example label="Input groups">
            <div className="grid gap-3">
              <Label htmlFor="search">Search repositories</Label>
              <InputGroup>
                <InputGroupAddon>
                  <Search aria-hidden="true" />
                </InputGroupAddon>
                <InputGroupInput id="search" placeholder="Search" />
              </InputGroup>
              <Label htmlFor="handle">Handle</Label>
              <InputGroup>
                <InputGroupAddon>
                  <InputGroupText>@</InputGroupText>
                </InputGroupAddon>
                <InputGroupInput id="handle" defaultValue="alex" />
              </InputGroup>
            </div>
          </Example>
          <Example label="Textarea and select">
            <div className="grid gap-3">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" placeholder="Describe the change" rows={3} />
              <Label htmlFor="visibility">Visibility</Label>
              <VisibilitySelect />
            </div>
          </Example>
        </div>
      </Section>

      <Section {...componentSections[2]!}>
        <div className="grid gap-6 lg:grid-cols-2">
          <Example label="Checkboxes">
            <div className="grid gap-3">
              <Label>
                <Checkbox defaultChecked /> Watch repository
              </Label>
              <Label>
                <Checkbox indeterminate /> Select repositories
              </Label>
              <Label>
                <Checkbox disabled /> Unavailable
              </Label>
            </div>
          </Example>
          <Example label="Toggles and toggle groups">
            <div className="grid gap-4">
              <div className="flex gap-2">
                <Toggle aria-label="Bold">
                  <Bold />
                </Toggle>
                <Toggle defaultPressed aria-label="Italic">
                  <Italic />
                </Toggle>
                <Toggle disabled aria-label="Underline">
                  <Underline />
                </Toggle>
              </div>
              <ToggleGroup defaultValue={["unified"]} aria-label="Diff layout">
                <ToggleGroupItem value="unified">Unified</ToggleGroupItem>
                <ToggleGroupItem value="split">Split</ToggleGroupItem>
              </ToggleGroup>
            </div>
          </Example>
        </div>
      </Section>

      <Section {...componentSections[3]!}>
        <div className="grid gap-6 lg:grid-cols-2">
          <Example label="Segmented">
            <RepositoryTabs />
          </Example>
          <Example label="Underline">
            <RepositoryTabs variant="underline" />
          </Example>
        </div>
      </Section>

      <Section {...componentSections[4]!}>
        <Example label="Dialog, alert dialog, popover, tooltip and menu">
          <div className="flex flex-wrap gap-3">
            <Dialog>
              <DialogTrigger render={<Button />}>Edit repository</DialogTrigger>
              <DialogPopup>
                <DialogHeader>
                  <DialogTitle>Edit repository</DialogTitle>
                  <DialogDescription>Update repository details.</DialogDescription>
                </DialogHeader>
                <DialogPanel>
                  <div className="grid gap-3">
                    <Label htmlFor="dialog-name">Name</Label>
                    <Input id="dialog-name" defaultValue="signal" />
                  </div>
                </DialogPanel>
                <DialogFooter>
                  <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
                  <DialogClose render={<Button />}>Save changes</DialogClose>
                </DialogFooter>
              </DialogPopup>
            </Dialog>

            <AlertDialog>
              <AlertDialogTrigger render={<Button variant="destructive" />}>
                Delete repository
              </AlertDialogTrigger>
              <AlertDialogPopup>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete repository?</AlertDialogTitle>
                  <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogClose render={<Button variant="outline" />}>Cancel</AlertDialogClose>
                  <AlertDialogClose render={<Button variant="destructive" />}>
                    Delete repository
                  </AlertDialogClose>
                </AlertDialogFooter>
              </AlertDialogPopup>
            </AlertDialog>

            <Popover>
              <PopoverTrigger render={<Button variant="outline" />}>
                Repository details
              </PopoverTrigger>
              <PopoverPopup>
                <PopoverTitle>signal</PopoverTitle>
                <PopoverDescription>Public repository owned by Alex.</PopoverDescription>
                <PopoverClose render={<Button size="sm" />}>Close</PopoverClose>
              </PopoverPopup>
            </Popover>

            <Tooltip>
              <TooltipTrigger render={<Button variant="outline" />}>Watch</TooltipTrigger>
              <TooltipPopup>Receive updates about this repository</TooltipPopup>
            </Tooltip>

            <Menu>
              <MenuTrigger render={<Button variant="secondary" />}>Repository actions</MenuTrigger>
              <MenuPopup>
                <MenuItem>
                  Open repository<MenuShortcut>Enter</MenuShortcut>
                </MenuItem>
                <MenuItem disabled>Archive (unavailable)</MenuItem>
                <MenuSeparator />
                <MenuCheckboxItem defaultChecked>Watch repository</MenuCheckboxItem>
                <MenuSub>
                  <MenuSubTrigger>Sort by</MenuSubTrigger>
                  <MenuSubPopup>
                    <MenuRadioGroup defaultValue="recent">
                      <MenuGroupLabel>Order</MenuGroupLabel>
                      <MenuRadioItem value="recent">Recent</MenuRadioItem>
                      <MenuRadioItem value="name">Name</MenuRadioItem>
                    </MenuRadioGroup>
                  </MenuSubPopup>
                </MenuSub>
                <MenuSeparator />
                <MenuItem variant="destructive">Delete repository</MenuItem>
              </MenuPopup>
            </Menu>
          </div>
        </Example>
      </Section>

      <Section {...componentSections[5]!}>
        <Example label="Alerts">
          <div className="grid gap-3">
            {statusVariants.map((variant) => (
              <Alert key={variant} variant={variant}>
                <Info />
                <AlertTitle className="capitalize">{variant}</AlertTitle>
                <AlertDescription>Repository changes are ready to review.</AlertDescription>
                <AlertAction>
                  <Button size="sm" variant="ghost">
                    Review
                  </Button>
                </AlertAction>
              </Alert>
            ))}
          </div>
        </Example>
        <Example label="Badges">
          <div className="flex flex-wrap gap-2">
            {badgeVariants.map((variant) => (
              <Badge key={variant} variant={variant}>
                {variant}
              </Badge>
            ))}
          </div>
        </Example>
        <Example label="Loading">
          <div className="flex flex-wrap items-center gap-6">
            <Spinner />
            <div className="grid w-64 gap-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          </div>
        </Example>
      </Section>

      <Section {...componentSections[6]!}>
        <div className="grid gap-6 lg:grid-cols-2">
          <Example label="Card">
            <Card>
              <CardHeader>
                <CardTitle>signal</CardTitle>
                <CardDescription>A place to collaborate</CardDescription>
              </CardHeader>
              <CardPanel>Review code and discuss changes.</CardPanel>
              <CardFooter>
                <Button>Open repository</Button>
              </CardFooter>
            </Card>
          </Example>
          <Example label="Empty state">
            <Empty>
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <Inbox />
                </EmptyMedia>
                <EmptyTitle>No repositories yet</EmptyTitle>
                <EmptyDescription>Create a repository to start collaborating.</EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button>Create repository</Button>
              </EmptyContent>
            </Empty>
          </Example>
          <Example label="Avatars, keyboard shortcuts and separators">
            <div className="grid gap-4">
              <div className="flex gap-3">
                <Avatar>
                  <AvatarFallback>AL</AvatarFallback>
                </Avatar>
                <Avatar>
                  <AvatarFallback>CO</AvatarFallback>
                </Avatar>
              </div>
              <Separator />
              <p className="text-sm">
                Open search{" "}
                <KbdGroup>
                  <Kbd>Ctrl</Kbd>
                  <Kbd>K</Kbd>
                </KbdGroup>
              </p>
            </div>
          </Example>
        </div>
      </Section>
    </>
  );
}

function VisibilitySelect() {
  const [value, setValue] = useState<string | null>("private");
  return (
    <Select value={value} onValueChange={setValue}>
      <SelectTrigger id="visibility">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        <SelectItem value="private">Private</SelectItem>
        <SelectItem value="public">Public</SelectItem>
        <SelectItem value="internal" disabled>
          Internal (unavailable)
        </SelectItem>
      </SelectPopup>
    </Select>
  );
}

function RepositoryTabs({ variant }: { variant?: "default" | "underline" }) {
  return (
    <Tabs defaultValue="code">
      <TabsList variant={variant}>
        <TabsTab value="code">Code</TabsTab>
        <TabsTab value="issues">Issues</TabsTab>
        <TabsTab value="settings" disabled>
          Settings
        </TabsTab>
      </TabsList>
      <TabsPanel value="code" className="p-4 text-sm">
        Repository files
      </TabsPanel>
      <TabsPanel value="issues" className="p-4 text-sm">
        Open issues
      </TabsPanel>
    </Tabs>
  );
}
