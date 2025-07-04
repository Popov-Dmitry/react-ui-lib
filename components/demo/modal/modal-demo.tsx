import React, { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

const ArrowLeft = () => (
  <svg
    height="16"
    strokeLinejoin="round"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M6.46966 13.7803L6.99999 14.3107L8.06065 13.25L7.53032 12.7197L3.56065 8.75001H14.25H15V7.25001H14.25H3.56065L7.53032 3.28034L8.06065 2.75001L6.99999 1.68935L6.46966 2.21968L1.39644 7.2929C1.00592 7.68342 1.00592 8.31659 1.39644 8.70711L6.46966 13.7803Z"
    />
  </svg>
);

export const ModalDemo = () => {
  const [open1, setOpen1] = useState(false);
  const [open2, setOpen2] = useState(false);
  const [open3, setOpen3] = useState(false);
  const [open4, setOpen4] = useState(false);
  const [open5, setOpen5] = useState(false);
  const [open6, setOpen6] = useState(false);
  const initialFocusRef = useRef<HTMLButtonElement>(null);

  return (
    <div className="min-h-[100vh] flex flex-col items-center justify-center gap-10 pb-4">
      <div className="flex flex-col gap-2">
        <div className="font-bold text-xl dark:text-white">Default</div>
        <div>
          <Button onClick={() => setOpen1(true)} size="small">
            Open Modal
          </Button>

          <Modal.Modal active={open1} onClickOutside={() => setOpen1(false)}>
            <Modal.Body>
              <Modal.Header>
                <Modal.Title>Create Token</Modal.Title>
                <Modal.Subtitle>
                  Enter a unique name for your token to differentiate it from other
                  tokens and then select the scope.
                </Modal.Subtitle>
              </Modal.Header>

              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
            </Modal.Body>

            <Modal.Actions>
              <Modal.Action onClick={() => setOpen1(false)} type="secondary">
                Cancel
              </Modal.Action>

              <Modal.Action onClick={() => setOpen1(false)}>Submit</Modal.Action>
            </Modal.Actions>
          </Modal.Modal>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <div className="font-bold text-xl dark:text-white">Sticky</div>
        <div>
          <Button onClick={() => setOpen2(true)} size="small">
            Open Modal
          </Button>

          <Modal.Modal active={open2} onClickOutside={() => setOpen2(false)} sticky>
            <Modal.Body>
              <Modal.Header>
                <Modal.Title>Create Token</Modal.Title>
              </Modal.Header>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
            </Modal.Body>

            <Modal.Actions>
              <div className="flex gap-4">
                <Modal.Action onClick={() => setOpen2(false)} type="secondary">
                  Cancel
                </Modal.Action>
                <Modal.Action
                  onClick={() => setOpen2(false)}
                  prefix={<ArrowLeft />}
                  type="secondary"
                >
                  Previous
                </Modal.Action>
              </div>

              <Modal.Action onClick={() => setOpen2(false)}>Submit</Modal.Action>
            </Modal.Actions>
          </Modal.Modal>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <div className="font-bold text-xl dark:text-white">Single button</div>
        <div>
          <Button onClick={() => setOpen3(true)} size="small">
            Open Modal
          </Button>

          <Modal.Modal active={open3} onClickOutside={() => setOpen3(false)} sticky>
            <Modal.Body>
              <Modal.Header>
                <Modal.Title>Create Token</Modal.Title>
              </Modal.Header>
              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
            </Modal.Body>
            <Modal.Actions>
              <Modal.Action fullWidth onClick={() => setOpen3(false)}>
                Cancel
              </Modal.Action>
            </Modal.Actions>
          </Modal.Modal>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <div className="font-bold text-xl dark:text-white">Disabled actions</div>
        <div>
          <Button onClick={() => setOpen4(true)} size="small">
            Open Modal
          </Button>

          <Modal.Modal active={open4} onClickOutside={() => setOpen4(false)}>
            <Modal.Body>
              <Modal.Header>
                <Modal.Title>Modal</Modal.Title>
                <Modal.Subtitle>This is a modal.</Modal.Subtitle>
              </Modal.Header>

              <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">
                Some content contained within the modal.
              </div>
            </Modal.Body>

            <Modal.Actions>
              <Modal.Action onClick={() => setOpen4(false)} type="secondary">
                Cancel
              </Modal.Action>

              <Modal.Action disabled onClick={() => setOpen4(false)}>
                Submit
              </Modal.Action>
            </Modal.Actions>
          </Modal.Modal>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <div className="font-bold text-xl dark:text-white">Inset</div>
        <div>
          <Button onClick={() => setOpen5(true)} size="small">
            Open Modal
          </Button>

          <Modal.Modal active={open5} onClickOutside={() => setOpen5(false)}>
            <Modal.Body>
              <Modal.Header>
                <Modal.Title>Modal</Modal.Title>
                <Modal.Subtitle>This is a modal.</Modal.Subtitle>
              </Modal.Header>

              <Modal.Inset>
                <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">Content within the inset.</div>
              </Modal.Inset>

              <div className="pt-6">
                <div className="font-sans text-sm text-[#171717] dark:text-[#ededed]">Content outside the inset.</div>
              </div>
            </Modal.Body>

            <Modal.Actions>
              <Modal.Action onClick={() => setOpen5(false)} type="secondary">
                Cancel
              </Modal.Action>

              <Modal.Action onClick={() => setOpen5(false)}>Submit</Modal.Action>
            </Modal.Actions>
          </Modal.Modal>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <div className="font-bold text-xl dark:text-white">Control initial focus</div>
        <div>
          <Button onClick={() => setOpen6(true)} size="small">
            Open Modal
          </Button>

          <Modal.Modal
            active={open6}
            initialFocusRef={initialFocusRef}
            onClickOutside={() => setOpen6(false)}
          >
            <Modal.Body>
              <Modal.Header>
                <Modal.Title>Initial Focus</Modal.Title>
                <Modal.Subtitle>
                  This Modal.Modal is set up to programmatically move the focus onto the
                  Submit button, making it possible to promptly continue with the
                  Enter key.
                </Modal.Subtitle>
              </Modal.Header>
            </Modal.Body>

            <Modal.Actions>
              <Modal.Action onClick={() => setOpen6(false)} type="secondary">
                Cancel
              </Modal.Action>

              <Modal.Action onClick={() => setOpen6(false)} ref={initialFocusRef}>
                Submit
              </Modal.Action>
            </Modal.Actions>
          </Modal.Modal>
        </div>
      </div>
    </div>
  );
};