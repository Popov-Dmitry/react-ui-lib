import React from "react";

export const Table = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="w-full overflow-auto min-w-[248px] p-6 rounded-lg relative border border-[#00000014] dark:border-[#1f1f1f] bg-white dark:bg-[#0a0a0a]">
      <table className="w-full border-collapse text-[14px] font-sans text-[#666666] dark:text-[#a1a1a1]">
        {children}
      </table>
    </div>
  );
};

Table.Colgroup = ({ children }: { children: React.ReactNode }) => {
  return <colgroup>{children}</colgroup>;
};

Table.Col = ({ className }: { className?: string }) => {
  return <col className={className} />;
};

Table.Header = ({ children }: { children: React.ReactNode }) => {
  return <thead className="border-b border-[#00000014] dark:border-[#1f1f1f]">{children}</thead>;
};

Table.Body = ({ children, striped, interactive, virtualize }: {
  children: React.ReactNode,
  striped?: boolean,
  interactive?: boolean,
  virtualize?: boolean
}) => {
  return (
    <>
      <tbody className="table-row h-3" />
      <tbody className={`${striped ? "[&_tr:where(:nth-child(odd))]:bg-[#fafafa] dark:[&_tr:where(:nth-child(odd))]:bg-black" : ""}${interactive ? " [&_tr:hover]:bg-[#f2f2f2] dark:[&_tr:hover]:bg-[#1a1a1a]" : ""}`}>
        {children}
      </tbody>
    </>
  );
};

Table.Row = ({ children }: { children: React.ReactNode }) => {
  return <tr className="[&_td:first-child]:rounded-l-[4px] [&_td:last-child]:rounded-r-[4px] transition-colors">{children}</tr>;
};

Table.Head = ({ children }: { children: React.ReactNode }) => {
  return <th className="h-10 px-2 align-middle font-medium text-left last:text-right">{children}</th>;
};

Table.Cell = ({ children, className, colSpan }: { children: React.ReactNode, className?: string, colSpan?: number }) => {
  return <td className={`px-2 py-2.5 align-middle last:text-right ${className || ""}`} colSpan={colSpan}>{children}</td>;
};

Table.Footer = ({ children }: { children: React.ReactNode }) => {
  return <tfoot className="border-t border-[#00000014] dark:border-[#1f1f1f]">{children}</tfoot>;
};
