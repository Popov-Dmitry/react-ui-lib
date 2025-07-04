import React, { Fragment } from "react";
import { Note, TNoteType } from "@/components/ui/note";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const types: TNoteType[] = [
  "secondary",
  "tertiary",
  "warning",
  "success",
  "default",
  "alert",
  "error",
  "lite",
  "ghost",
  "alert",
  "violet",
  "cyan",
  "rotate-ccw"
];

export const NoteDemo = () => {
  return (
    <div className="min-h-[100vh] flex flex-col gap-5 items-center justify-center p-4">
      <div className="flex flex-col gap-4 w-3/4">
        <div className="font-bold text-xl dark:text-white">Default</div>
        <div className="flex items-center justify-between gap-4">
          <Note size="small">A small note.</Note>
          <Note>A default note.</Note>
          <Note size="large">A large note.</Note>
        </div>
      </div>
      <div className="flex flex-col items-start gap-4 w-3/4">
        <div className="font-bold text-xl dark:text-white">Action</div>
        <Note action={<Button size="small">Upgrade</Button>}>
          This note details some information.
        </Note>
        <Note action={<Button size="small">Upgrade</Button>}>
          This note details a large amount information that could potentially wrap
          into two or more lines, forcing the height of the Note to be larger.
        </Note>
      </div>
      <div className="flex flex-col gap-4 w-3/4">
        <div className="font-bold text-xl dark:text-white">Success</div>
        <Note type="success">This note details some success information.</Note>
        <Note action={<Button size="small">Upgrade</Button>} type="success">
          This note details some success information.
        </Note>
        <Note action={<Button size="small">Upgrade</Button>} type="success">
          This note details some success information. Check{" "}
          <Link href="/#">the documentation</Link> to learn more.
        </Note>
        <Note fill type="success">
          This filled note details some success information.
        </Note>
        <Note action={<Button size="small">Upgrade</Button>} fill type="success">
          This filled note details some success information.
        </Note>
        <Note action={<Button size="small">Upgrade</Button>} fill type="success">
          This filled note details some success information. Check{" "}
          <Link data-zone="same" href="/geist#">
            the documentation
          </Link>{" "}
          to learn more.
        </Note>
      </div>
      <div className="flex flex-col gap-4 w-3/4">
        <div className="font-bold text-xl dark:text-white">Error</div>
        <Note type="error">This note details some error information.</Note>
        <Note action={<Button size="small">Upgrade</Button>} type="error">
          This note details some error information.
        </Note>
        <Note action={<Button size="small">Upgrade</Button>} type="error">
          This note details some success information. Check{" "}
          <Link href="/geist#">the documentation</Link> to learn more.
        </Note>
        <Note fill type="error">
          This filled note details some error information.
        </Note>
        <Note action={<Button size="small">Upgrade</Button>} fill type="error">
          This filled note details some error information.
        </Note>
        <Note action={<Button size="small">Upgrade</Button>} fill type="error">
          This filled note details some success information. Check{" "}
          <Link data-zone="same" href="/geist#">
            the documentation
          </Link>{" "}
          to learn more.
        </Note>
      </div>
      <div className="flex flex-col gap-4 w-3/4">
        <div className="font-bold text-xl dark:text-white">Warning</div>
        <Note type="warning">This note details some warning information.</Note>
        <Note action={<Button size="small">Upgrade</Button>} type="warning">
          This note details some warning information.
        </Note>
        <Note action={<Button size="small">Upgrade</Button>} type="warning">
          This note details some success information. Check{" "}
          <Link href="/geist#">the documentation</Link> to learn more.
        </Note>
        <Note fill type="warning">
          This filled note details some warning information.
        </Note>
        <Note action={<Button size="small">Upgrade</Button>} fill type="warning">
          This filled note details some warning information.
        </Note>
        <Note action={<Button size="small">Upgrade</Button>} fill type="warning">
          This filled note details some success information. Check{" "}
          <Link data-zone="same" href="/geist#">
            the documentation
          </Link>{" "}
          to learn more.
        </Note>
      </div>
      <div className="flex flex-col gap-4 w-3/4">
        <div className="font-bold text-xl dark:text-white">Secondary</div>
        <Note type="secondary">
          This note details some secondary information.
        </Note>
        <Note action={<Button size="small">Upgrade</Button>} type="secondary">
          This note details some secondary information.
        </Note>
        <Note action={<Button size="small">Upgrade</Button>} type="secondary">
          This note details some success information. Check{" "}
          <Link data-zone="same" href="geist/#">
            the documentation
          </Link>{" "}
          to learn more.
        </Note>
        <Note fill type="secondary">
          This filled note details some secondary information.
        </Note>
        <Note
          action={<Button size="small">Upgrade</Button>}
          fill
          type="secondary"
        >
          This filled note details some secondary information.
        </Note>
        <Note
          action={<Button size="small">Upgrade</Button>}
          fill
          type="secondary"
        >
          This filled note details some success information. Check{" "}
          <Link data-zone="same" href="/geist#">
            the documentation
          </Link>{" "}
          to learn more.
        </Note>
      </div>
      <div className="flex flex-col gap-4 w-3/4">
        <div className="font-bold text-xl dark:text-white">Violet</div>
        <Note type="violet">This note details some violet information.</Note>
        <Note action={<Button size="small">Upgrade</Button>} type="violet">
          This note details some violet information.
        </Note>
        <Note action={<Button size="small">Upgrade</Button>} type="violet">
          This note details some success information. Check{" "}
          <Link href="/#">the documentation</Link> to learn more.
        </Note>
        <Note fill type="violet">
          This filled note details some violet information.
        </Note>
        <Note action={<Button size="small">Upgrade</Button>} fill type="violet">
          This filled note details some violet information.
        </Note>
        <Note action={<Button size="small">Upgrade</Button>} fill type="violet">
          This filled note details some success information. Check{" "}
          <Link data-zone="same" href="/geist#">
            the documentation
          </Link>{" "}
          to learn more.
        </Note>
      </div>
      <div className="flex flex-col gap-4 w-3/4">
        <div className="font-bold text-xl dark:text-white">Cyan</div>
        <Note type="cyan">This note details some cyan information.</Note>
        <Note action={<Button size="small">Upgrade</Button>} type="cyan">
          This note details some cyan information.
        </Note>
        <Note action={<Button size="small">Upgrade</Button>} type="cyan">
          This note details some success information. Check{" "}
          <Link data-zone="same" href="/geist#">
            the documentation
          </Link>{" "}
          to learn more.
        </Note>
        <Note fill type="cyan">
          This filled note details some cyan information.
        </Note>
        <Note action={<Button size="small">Upgrade</Button>} fill type="cyan">
          This filled note details some cyan information.
        </Note>
        <Note action={<Button size="small">Upgrade</Button>} fill type="cyan">
          This filled note details some success information. Check{" "}
          <Link data-zone="same" href="/geist#">
            the documentation
          </Link>{" "}
          to learn more.
        </Note>
      </div>
      <div className="flex flex-col gap-4 w-3/4">
        <div className="font-bold text-xl dark:text-white">Disabled</div>
        <Note
          action={<Button size="small">Upgrade</Button>}
          disabled
          fill
          type="warning"
        >
          This note details a warning.
        </Note>
        <Note
          action={<Button size="small">Upgrade</Button>}
          disabled
          fill
          type="warning"
        >
          This filled note details some success information. Check{" "}
          <Link data-zone="same" href="/geist#">
            the documentation
          </Link>{" "}
          to learn more.
        </Note>
      </div>
      <div className="flex flex-col gap-4 w-3/4">
        <div className="font-bold text-xl dark:text-white">Labels</div>
        <div className="flex flex-col gap-4">
          <div className="font-bold dark:text-white">Default label</div>
          {types.map((t) => (
            <Fragment key={t}>
              <Note type={t}>This is a note of type `{t}`.</Note>
              <Note fill type={t}>
                This is a fill note of type `{t}`.
              </Note>
            </Fragment>
          ))}
        </div>
        <div className="flex flex-col gap-4">
          <div className="font-bold dark:text-white">Custom label</div>
          {types.map((t) => (
            <Fragment key={t}>
              <Note label={t} type={t}>
                This is a note of type `{t}`.
              </Note>
              <Note fill label={t} type={t}>
                This is a fill note of type `{t}`.
              </Note>
            </Fragment>
          ))}
        </div>
        <div className="flex flex-col gap-4">
          <div className="font-bold dark:text-white">No label</div>
          {types.map((t) => (
            <Fragment key={t}>
              <Note label={false} type={t}>
                This is a note of type `{t}`.
              </Note>
              <Note fill label={false} type={t}>
                This is a fill note of type `{t}`.
              </Note>
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};