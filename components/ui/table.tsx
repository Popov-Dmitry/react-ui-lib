import React from "react";

export const Table = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="w-full p-6 rounded-lg relative border border-[#00000014]">
      <table className="w-full border-collapse bg-white text-[14px] font-sans text-[#666666]">
        {children}
      </table>
    </div>
  );
};

Table.Header = ({ children }: { children: React.ReactNode }) => {
  return <thead className="border-b border-[#00000014]" >{children}</thead>;
};

Table.Body = ({ children }: { children: React.ReactNode }) => {
  return <tbody>{children}</tbody>;
};

Table.Row = ({ children }: { children: React.ReactNode }) => {
  return <tr>{children}</tr>;
};

Table.Head = ({ children }: { children: React.ReactNode }) => {
  return <th className="h-10 px-2 align-middle font-medium text-left last:text-right">{children}</th>;
};

Table.Cell = ({ children }: { children: React.ReactNode }) => {
  return <td className="px-2 py-2.5 align-middle last:text-right">{children}</td>;
};
