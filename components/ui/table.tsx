import React, { useEffect, useMemo, useRef, useState } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";

export const Table = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="w-full overflow-auto min-w-[248px] p-6 rounded-lg relative border border-gray-alpha-400 bg-background-100">
      <table className="w-full border-collapse text-sm font-sans text-gray-900">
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
  return <thead className="border-b border-gray-alpha-400">{children}</thead>;
};


// Table.Body = ({
//                 children,
//                 striped,
//                 interactive,
//                 virtualize = false,
//               }: {
//   children: React.ReactNode;
//   striped?: boolean;
//   interactive?: boolean;
//   virtualize?: boolean;
// }) => {
//   if (!virtualize) {
//     return (
//       <>
//         <tbody className="table-row h-3" />
//         <tbody
//           className={`${striped ? "[&_tr:where(:nth-child(odd))]:bg-background-200" : ""} ${
//             interactive ? " [&_tr:hover]:bg-gray-100" : ""
//           }`}
//         >
//         {children}
//         </tbody>
//       </>
//     );
//   }
//
//   return <VirtualWrapper>{children}</VirtualWrapper>;
// };
//
// // 🔥 Компонент для виртуализации
// const VirtualWrapper = ({ children }: { children: React.ReactNode }) => {
//   const parentRef = useRef<HTMLDivElement>(null);
//   const rows = React.Children.toArray(children);
//
//   // Настройки виртуализации
//   const rowVirtualizer = useVirtualizer({
//     count: rows.length,
//     getScrollElement: () => parentRef.current,
//     estimateSize: () => 40, // Фиксированная высота строки
//     overscan: 15, // Количество дополнительных строк за пределами экрана
//   });
//
//   return (
//     // <div ref={parentRef} className="overflow-y-auto max-h-96">
//     //    Контейнер, чтобы tbody не схлопывался
//     //   <table className="w-full border-collapse">
//         <tbody
//           style={{
//             position: "relative",
//             height: `${rowVirtualizer.getTotalSize()}px`, // Устанавливаем высоту списка
//           }}
//         >
//         {rowVirtualizer.getVirtualItems().map((virtualRow) => (
//           <tr
//             key={virtualRow.index}
//             //@ts-ignore
//             ref={rowVirtualizer.measureElement}
//             className="[&_td:first-child]:rounded-l-[4px] [&_td:last-child]:rounded-r-[4px] transition-colors"
//             style={{
//               transform: `translateY(${virtualRow.start}px)`,
//               position: "absolute",
//               top: 0,
//               width: "100%",
//             }}
//           >
//             {rows[virtualRow.index]}
//           </tr>
//         ))}
//         </tbody>
//     //   {/*</table>*/}
//     // {/*</div>*/}
//   );
// };

// 🔥 Компонент для виртуализации
const VirtualWrapper = ({ children,                 striped,
                          interactive, }: { children: React.ReactNode;   striped?: boolean;
  interactive?: boolean; }) => {
  const parentRef = useRef<HTMLDivElement>(null);
  const rows = React.Children.toArray(children);
  // const clones = React.Children.map(children, (child) =>
  //   (React.cloneElement(child, {style: {
  //       transform: `translateY(${virtualRow.start}px)`,
  //       position: "absolute",
  //       top: 0,
  //       width: "100%",
  //     }}))
  // );;
  console.log(striped, interactive);
  const [scrollElement, setScrollElement] = useState<any>(null);

  // const moveChildren = () => {
  //   if (parentRef.current) {
  //     parentRef.current.querySelectorAll("tr").forEach((el, index) => {
  //       (el as HTMLElement).style.transform = `translateY(${index * 40}px))`;
  //     });
  //   }
  // };

  useEffect(() => {
    if (parentRef.current) {
      setScrollElement(parentRef.current);
    }
  }, []);

  // useEffect(() => {
  //   moveChildren()
  // }, [children]);

  // Настройки виртуализации
  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => scrollElement,
    estimateSize: () => 40, // Фиксированная высота строки
    overscan: 5, // Количество дополнительных строк за пределами экрана
  });

  // const virtualRows = useMemo(
  //   () =>
  //     rowVirtualizer.getVirtualItems().map((virtualRow) => {
  //       const row = rows[virtualRow.index] as React.ReactElement;
  //       return React.cloneElement(row, {
  //         key: virtualRow.index,
  //         //@ts-ignore
  //         style: {
  //           //@ts-ignore
  //           ...(row.props.style || {}),
  //           transform: `translateY(${virtualRow.start}px)`,
  //           position: "absolute",
  //           top: 0,
  //           width: "100%",
  //         },
  //       });
  //     }),
  //   [rowVirtualizer.getVirtualItems(), rows]
  // );


  const test = rows[0];
  //@ts-ignore
  console.log(test, Object.values(test.props.item));

  return (
    // <div ref={parentRef} className="overflow-y-auto max-h-96">
    //   <table className="w-full border-collapse">
    <>
      <tbody className="table-row h-3" />
      <tbody
        //@ts-ignore
        ref={parentRef}
        style={{
          position: "relative",
          height: `${rowVirtualizer.getTotalSize()}px`, // Устанавливаем высоту списка
        }}
        className={`${striped ? "[&_tr:where(:nth-child(odd))]:bg-background-200" : ""} ${
          interactive ? " [&_tr:hover]:bg-gray-100" : ""
        }`}
      >
      {/*{rowVirtualizer.getVirtualItems().map((virtualRow) => (*/}
      {/*  <React.Fragment key={virtualRow.index}>*/}
      {/*    {rows[virtualRow.index]}*/}
      {/*  </React.Fragment>*/}
      {/*))}*/}
      {rowVirtualizer.getVirtualItems().map((virtualRow) => (
        // @ts-ignore
        // React.cloneElement(rows[virtualRow.index], {
        //         key: virtualRow.index,
        //         //@ts-ignore
        //         style: {
        //           //@ts-ignore
        //           // ...(row.props.style || {}),
        //           transform: `translateY(${virtualRow.start}px)`,
        //           position: "absolute",
        //           top: 0,
        //           width: "100%",
        //         },
        //       })
        <tr
          key={virtualRow.index}
          // ref={virtualRow.measureElement}
          className="[&_td:first-child]:rounded-l-[4px] [&_td:last-child]:rounded-r-[4px] transition-colors"
          style={{
            transform: `translateY(${virtualRow.start}px)`,
            // position: "absolute",
            display: "flex",
            top: 0,
            // left: 0,
            width: "100%",
          }}
        >
          {/*@ts-ignore*/}
          {Object.values(rows[virtualRow.index].props.item).map((item: React.ReactNode) => (
            // @ts-ignore
            <Table.Cell {...rows[virtualRow.index].props}>{item}</Table.Cell>
          ))}
        </tr>
      ))}
      </tbody>
    </>
    // {/*//   </table>*/}
    // </div>
  );
};

Table.Body = ({
                children,
                striped,
                interactive,
                virtualize = false,
              }: {
  children: React.ReactNode;
  striped?: boolean;
  interactive?: boolean;
  virtualize?: boolean;
}) => {
  if (!virtualize) {
    return (
      <>
        <tbody className="table-row h-3" />
        <tbody
          className={`${striped ? "[&_tr:where(:nth-child(odd))]:bg-background-200" : ""} ${
            interactive ? " [&_tr:hover]:bg-gray-100" : ""
          }`}
        >
        {children}
        </tbody>
      </>
    );
  }

  return <VirtualWrapper striped={striped} interactive={interactive}>{children}</VirtualWrapper>;
};


Table.Row = ({ children }: { children: React.ReactNode }) => {
  return (
    <tr className="[&_td:first-child]:rounded-l-[4px] [&_td:last-child]:rounded-r-[4px] transition-colors">
      {children}
    </tr>
  );
};

Table.Head = ({ children }: { children: React.ReactNode }) => {
  return (
    <th className="h-10 px-2 align-middle font-medium text-left last:text-right">
      {children}
    </th>
  );
};

Table.Cell = ({
                children,
                className,
                colSpan,
              }: {
  children: React.ReactNode;
  className?: string;
  colSpan?: number;
}) => {
  // console.log(React.Children.toArray(children));
  return (
    <td
      className={`px-2 py-2.5 align-middle last:text-right ${className || ""}`}
      colSpan={colSpan}
    >
      {children}
    </td>
  );
};

Table.Footer = ({ children }: { children: React.ReactNode }) => {
  return <tfoot className="border-t border-gray-alpha-400">{children}</tfoot>;
};
