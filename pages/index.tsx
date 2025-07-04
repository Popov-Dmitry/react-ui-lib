import React, { ReactElement, useEffect, useState } from "react";
import { ProductHuntBadgeDemo } from "@/components/demo/product-hunt-badge/product-hunt-badge-demo";
import { SnippetDemo } from "@/components/demo/snippet/snippet-demo";
import { TabsDemo } from "@/components/demo/tabs/tabs-demo";
import { ThemeSwitcherDemo } from "@/components/demo/theme-switcher/theme-switcher-demo";
import { GaugeDemo } from "@/components/demo/gauge/gauge-demo";
import { ShowMoreDemo } from "@/components/demo/show-more/show-more-demo";
import { TableDemo } from "@/components/demo/table/table-demo";
import { ScrollerDemo } from "@/components/demo/scroller/scroller-demo";
import { RelativeTimeCardDemo } from "@/components/demo/relative-time-card/relative-time-card-demo";
import { TooltipDemo } from "@/components/demo/tooltip/tooltip-demo";
import { SliderDemo } from "@/components/demo/slider/slider-demo";
import { BadgeDemo } from "@/components/demo/badge/badge-demo";
import { ChoiceboxGroupDemo } from "@/components/demo/choicebox-group/choicebox-group-demo";
import { SpinnerDemo } from "@/components/demo/spinner/spinner-demo";
import { ButtonDemo } from "@/components/demo/button/button-demo";
import { ModalDemo } from "@/components/demo/modal/modal-demo";
import { SelectDemo } from "@/components/demo/select/select-demo";
import { CodeBlockDemo } from "@/components/demo/code-block/code-block-demo";
import { ContextCardDemo } from "@/components/demo/context-card/context-card-demo";
import { CheckboxDemo } from "@/components/demo/checkbox/checkbox-demo";
import { ErrorDemo } from "@/components/demo/error/error-demo";
import { TextareaDemo } from "@/components/demo/textarea/textarea-demo";
import { ToggleDemo } from "@/components/demo/toggle-demo/toggle-demo";
import { StatusDotDemo } from "@/components/demo/status-dot/status-dot-demo";
import { NoteDemo } from "@/components/demo/note/note-demo";
import { MenuDemo } from "@/components/demo/menu/menu-demo";
import { KeyboardInputDemo } from "@/components/demo/keyboard-input/keyboard-input-demo";
import { CalendarDemo } from "@/components/demo/calendar/calendar-demo";
import { InputDemo } from "@/components/demo/input/input-demo";
import { MaterialDemo } from "@/components/demo/material/material-demo";
import { DescriptionDemo } from "@/components/demo/description/description-demo";
import { PaginationDemo } from "@/components/demo/pagination/pagination-demo";
import { LoadingDotsDemo } from "@/components/demo/loading-dots/loading-dots-demo";
import { ProgressDemo } from "@/components/demo/progress/progress-demo";
import { StackDemo } from "@/components/demo/stack/stack-demo";
import { EmptyStateDemo } from "@/components/demo/empty-state/empty-state-demo";
import { SplitButtonDemo } from "@/components/demo/split-button/split-button-demo";
import { ProjectBannerDemo } from "@/components/demo/project-banner/project-banner-demo";
import { TextDemo } from "@/components/demo/text/text-demo";
import { CollapseDemo } from "@/components/demo/collapse/collapse-demo";
import { ComboboxDemo } from "@/components/demo/combobox/combobox-demo";
import { SkeletonDemo } from "@/components/demo/skeleton/skeleton-demo";
import { ContextMenuDemo } from "@/components/demo/context-menu/context-menu-demo";
import { AvatarDemo } from "@/components/demo/avatar/avatar-demo";
import { DrawerDemo } from "@/components/demo/drawer/drawer-demo";
import { RadioDemo } from "@/components/demo/radio/radio-demo";
import { SwitchDemo } from "@/components/demo/switch/switch-demo";
import { FeedbackDemo } from "@/components/demo/feedback/feedback-demo";
import { GridDemo } from "@/components/demo/grid/grid-demo";
import { CommandMenuDemo } from "@/components/demo/command-menu/command-menu-demo";
import { BookDemo } from "@/components/demo/book/book-demo";
import { ToastDemo } from "@/components/demo/toast/toast-demo";

interface Component {
  title: string;
  component: ReactElement;
}

const components: Component[] = [
  {
    title: "Product Hunt Badge",
    component: <ProductHuntBadgeDemo />
  },
  {
    title: "Snippet",
    component: <SnippetDemo />
  },
  {
    title: "Tabs",
    component: <TabsDemo />
  },
  {
    title: "Theme Switcher",
    component: <ThemeSwitcherDemo />
  },
  {
    title: "Gauge",
    component: <GaugeDemo />
  },
  {
    title: "Show More",
    component: <ShowMoreDemo />
  },
  {
    title: "Table",
    component: <TableDemo />
  },
  {
    title: "Scroller",
    component: <ScrollerDemo />
  },
  {
    title: "Slider",
    component: <SliderDemo />
  },
  {
    title: "Badge",
    component: <BadgeDemo />
  },
  {
    title: "Choicebox",
    component: <ChoiceboxGroupDemo />
  },
  {
    title: "Spinner",
    component: <SpinnerDemo />
  },
  {
    title: "Button",
    component: <ButtonDemo />
  },
  {
    title: "Modal",
    component: <ModalDemo />
  },
  {
    title: "Select",
    component: <SelectDemo />
  },
  {
    title: "Code Block",
    component: <CodeBlockDemo />
  },
  {
    title: "Tooltip",
    component: <TooltipDemo />
  },
  {
    title: "Context Card",
    component: <ContextCardDemo />
  },
  {
    title: "Relative Time Card",
    component: <RelativeTimeCardDemo />
  },
  {
    title: "Checkbox",
    component: <CheckboxDemo />
  },
  {
    title: "Error",
    component: <ErrorDemo />
  },
  {
    title: "Textarea",
    component: <TextareaDemo />
  },
  {
    title: "Toggle",
    component: <ToggleDemo />
  },
  {
    title: "Status Dot",
    component: <StatusDotDemo />
  },
  {
    title: "Note",
    component: <NoteDemo />
  },
  {
    title: "Menu",
    component: <MenuDemo />
  },
  {
    title: "Keyboard Input",
    component: <KeyboardInputDemo />
  },
  {
    title: "Calendar",
    component: <CalendarDemo />
  },
  {
    title: "Input",
    component: <InputDemo />
  },
  {
    title: "Material",
    component: <MaterialDemo />
  },
  {
    title: "Description",
    component: <DescriptionDemo />
  },
  {
    title: "Pagination",
    component: <PaginationDemo />
  },
  {
    title: "Loading Dots",
    component: <LoadingDotsDemo />
  },
  {
    title: "Progress",
    component: <ProgressDemo />
  },
  {
    title: "Stack",
    component: <StackDemo />
  },
  {
    title: "Empty State",
    component: <EmptyStateDemo />
  },
  {
    title: "Split Button",
    component: <SplitButtonDemo />
  },
  {
    title: "Project Banner",
    component: <ProjectBannerDemo />
  },
  {
    title: "Text",
    component: <TextDemo />
  },
  {
    title: "Collapse",
    component: <CollapseDemo />
  },
  {
    title: "Combobox",
    component: <ComboboxDemo />
  },
  {
    title: "Skeleton",
    component: <SkeletonDemo />
  },
  {
    title: "Context Menu",
    component: <ContextMenuDemo />
  },
  {
    title: "Avatar",
    component: <AvatarDemo />
  },
  {
    title: "Drawer",
    component: <DrawerDemo />
  },
  {
    title: "Radio",
    component: <RadioDemo />
  },
  {
    title: "Switch",
    component: <SwitchDemo />
  },
  {
    title: "Feedback",
    component: <FeedbackDemo />
  },
  {
    title: "Grid",
    component: <GridDemo />
  },
  {
    title: "Command Menu",
    component: <CommandMenuDemo />
  },
  {
    title: "Book",
    component: <BookDemo />
  },
  {
    title: "Toast",
    component: <ToastDemo />
  }
];

export default function Home() {
  const [currentComponent, setCurrentComponent] = useState<Component>(components[components.length - 1]);

  useEffect(() => {
    let theme;
    if (typeof window === "undefined") {
      theme = "system";
    } else {
      theme = localStorage.getItem("theme") || "system";
    }

    const root = document.documentElement;

    if (theme === "system") {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      root.classList.toggle("dark", prefersDark);
    } else {
      root.classList.toggle("dark", theme === "dark");
    }

    localStorage.setItem("theme", theme);
  }, []);

  return (
    <div className="bg-white dark:bg-black">
      {currentComponent.component}
      <div className="absolute top-4 left-4">
        {components.sort((a, b) => a.title.localeCompare(b.title)).map((item) => (
          <div key={item.title} className="flex gap-1">
            <input
              type="radio"
              name="component"
              id={item.title}
              value={item.title}
              checked={currentComponent.title === item.title}
              onClick={() => setCurrentComponent(item)}
            />
            <label htmlFor={item.title} className="dark:text-white">{item.title}</label>
          </div>
        ))}
      </div>
    </div>
  );
}
