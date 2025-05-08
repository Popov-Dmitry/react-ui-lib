import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToasts } from "@/hooks/use-toasts";
import Link from "next/link";

export const ToastDemo = () => {
  const toasts = useToasts();
  const [counter, setCounter] = useState(0);

  return (
    <div className="min-h-[100vh] flex flex-col gap-5 items-center p-4">
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Default</div>
        <Button
          onClick={(): void => {
            toasts.message({
              text: `The Evil Rabbit jumped over the fence. ${counter}`,
            });
            setCounter(counter + 1);
          }}
        >
          Show Toast
        </Button>
      </div>
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Multi-line</div>
        <Button
          onClick={(): void => {
            toasts.message({
              text: `The Evil Rabbit jumped over the fence. The Evil Rabbit jumped over the fence. The Evil Rabbit jumped over the fence. The Evil Rabbit jumped over the fence. ${counter}`,
            });
            setCounter(counter + 1);
          }}
        >
          Show Toast
        </Button>
      </div>
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">With jsx</div>
        <Button
          onClick={(): void => {
            toasts.message({
              text: (
                <>
                  <span className="font-bold">
                    The Evil Rabbit
                  </span>{' '}
                  jumped over the fence.
                </>
              )
            });
          }}
        >
          Show Toast
        </Button>
      </div>
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">With a link</div>
        <Button
          onClick={(): void => {
            toasts.message({
              text: (
                <>
                  The Evil Rabbit jumped over the fence. The Evil Rabbit jumped over
                  the{' '}
                  <Link href="/geist" className="text-gray-1000 underline font-medium">
                    fence again
                  </Link>
                  .
                </>
              )
            });
          }}
        >
          Show Toast
        </Button>
      </div>
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Preserve</div>
        <Button
          onClick={(): void => {
            toasts.message({
              text: 'The Evil Rabbit jumped over the fence.',
              preserve: true,
            });
          }}
        >
          Show Toast
        </Button>
      </div>
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Action</div>
        <Button
          onClick={(): void => {
            toasts.message({
              text: 'The Evil Rabbit jumped over the fence. The Evil Rabbit jumped over the fence again.',
              action: 'Undo',
            });
          }}
        >
          Show Toast
        </Button>
      </div>
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Undo</div>
        <Button
          onClick={(): void => {
            toasts.message({
              text: 'The Evil Rabbit jumped over the fence. The Evil Rabbit jumped over the fence again.',
              onUndoAction: () => 0,
            });
          }}
        >
          Show Toast
        </Button>
      </div>
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Success</div>
        <Button
          onClick={(): void => {
            toasts.success('The Evil Rabbit jumped over the fence.');
          }}
        >
          Show Toast
        </Button>
      </div>
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Warning</div>
        <Button
          onClick={(): void => {
            toasts.warning('The Evil Rabbit jumped over the fence.');
          }}
        >
          Show Toast
        </Button>
      </div>
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Error</div>
        <Button
          onClick={(): void => {
            toasts.error('The Evil Rabbit jumped over the fence.');
          }}
        >
          Show Toast
        </Button>
      </div>
    </div>
  );
};