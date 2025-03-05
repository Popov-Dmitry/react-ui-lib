import React from "react";
import { Table } from "@/components/ui/table";

export const TableDemo = () => {
  return (
    <div className="min-h-[100vh] pb-16px flex flex-col gap-48px items-center justify-center">
      <div className="w-full flex flex-col items-center justify-center">
        <div className="font-bold text-20px dark:text-white">Basic table</div>
        <div className="w-50% mt-[8px]">
          <Table>
            <Table.Header>
              <Table.Row>
                <Table.Head>Col 1</Table.Head>
                <Table.Head>Col 2</Table.Head>
                <Table.Head>Col 3</Table.Head>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              <Table.Row>
                <Table.Cell>Value 1.1</Table.Cell>
                <Table.Cell>Value 1.2</Table.Cell>
                <Table.Cell>Value 1.3</Table.Cell>
              </Table.Row>
              <Table.Row>
                <Table.Cell>Value 2.1</Table.Cell>
                <Table.Cell>Value 2.2</Table.Cell>
                <Table.Cell>Value 2.3</Table.Cell>
              </Table.Row>
              <Table.Row>
                <Table.Cell>Value 3.1</Table.Cell>
                <Table.Cell>Value 3.2</Table.Cell>
                <Table.Cell>Value 3.3</Table.Cell>
              </Table.Row>
            </Table.Body>
          </Table>
        </div>
      </div>
      <div className="w-full flex flex-col items-center justify-center">
        <div className="font-bold text-20px dark:text-white">Striped table</div>
        <div className="w-50% mt-[8px]">
          <Table>
            <Table.Header>
              <Table.Row>
                <Table.Head>Col 1</Table.Head>
                <Table.Head>Col 2</Table.Head>
                <Table.Head>Col 3</Table.Head>
              </Table.Row>
            </Table.Header>
            <Table.Body striped>
              <Table.Row>
                <Table.Cell>Value 1.1</Table.Cell>
                <Table.Cell>Value 1.2</Table.Cell>
                <Table.Cell>Value 1.3</Table.Cell>
              </Table.Row>
              <Table.Row>
                <Table.Cell>Value 2.1</Table.Cell>
                <Table.Cell>Value 2.2</Table.Cell>
                <Table.Cell>Value 2.3</Table.Cell>
              </Table.Row>
              <Table.Row>
                <Table.Cell>Value 3.1</Table.Cell>
                <Table.Cell>Value 3.2</Table.Cell>
                <Table.Cell>Value 3.3</Table.Cell>
              </Table.Row>
            </Table.Body>
          </Table>
        </div>
      </div>
      <div className="w-full flex flex-col items-center justify-center">
        <div className="font-bold text-20px dark:text-white">Interactive table</div>
        <div className="w-50% mt-[8px]">
          <Table>
            <Table.Header>
              <Table.Row>
                <Table.Head>Col 1</Table.Head>
                <Table.Head>Col 2</Table.Head>
                <Table.Head>Col 3</Table.Head>
              </Table.Row>
            </Table.Header>
            <Table.Body interactive>
              <Table.Row>
                <Table.Cell>Value 1.1</Table.Cell>
                <Table.Cell>Value 1.2</Table.Cell>
                <Table.Cell>Value 1.3</Table.Cell>
              </Table.Row>
              <Table.Row>
                <Table.Cell>Value 2.1</Table.Cell>
                <Table.Cell>Value 2.2</Table.Cell>
                <Table.Cell>Value 2.3</Table.Cell>
              </Table.Row>
              <Table.Row>
                <Table.Cell>Value 3.1</Table.Cell>
                <Table.Cell>Value 3.2</Table.Cell>
                <Table.Cell>Value 3.3</Table.Cell>
              </Table.Row>
            </Table.Body>
          </Table>
        </div>
      </div>
    </div>
  );
};