import React, { useState } from "react";
import { CodeBlock } from "@/components/ui/code-block";

const code = `function MyComponent(props) {
  return (
    <div>
      <h1>Hello, {props.name}!</h1>
      <p>This is an example React component.</p>
    </div>
  );
}`;

const codeTs = `function MyComponent(props: Props) {
	return (
	  <div>
		<h1>Hello, {props.name}!</h1>
		<p>Good to see you</p>
	  </div>
	);
}`;

const languages = [
  {
    label: "JavaScript",
    value: "js"
  },
  {
    label: "TypeScript",
    value: "ts"
  },
  {
    label: "Next.js",
    value: "next"
  }
];

const LanguageSwitcherDemo = () => {
  const [language, setLanguage] = useState("js");

  if (language === "ts") {
    return (
      <CodeBlock
        aria-label="Hello world"
        filename="Table.tsx"
        language="tsx"
        switcher={{
          options: languages,
          value: language,
          onChange: (l) => setLanguage(l)
        }}
      >
        {codeTs}
      </CodeBlock>
    );
  }

  if (language === "next") {
    return (
      <CodeBlock
        aria-label="Hello world"
        filename="Table.tsx"
        language="next"
        switcher={{
          options: languages,
          value: language,
          onChange: (l) => setLanguage(l)
        }}
      >
        {codeTs}
      </CodeBlock>
    );
  }

  return (
    <CodeBlock
      aria-label="Hello world"
      filename="Table.jsx"
      language="jsx"
      switcher={{
        options: languages,
        value: language,
        onChange: (l) => setLanguage(l)
      }}
    >
      {code}
    </CodeBlock>
  );
};

export const CodeBlockDemo = () => {
  return (
    <div className="min-h-[100vh] flex flex-col gap-10 items-center justify-center pb-4">
      <div className="flex flex-col gap-2 w-[60%]">
        <div className="font-bold text-20px dark:text-white">Default</div>
        <CodeBlock aria-label="Hello world" filename="Table.jsx" language="jsx">
          {code}
        </CodeBlock>
      </div>
      <div className="flex flex-col gap-2 w-[60%]">
        <div className="font-bold text-20px dark:text-white">No filename</div>
        <CodeBlock aria-label="Hello world" language="jsx">
          {code}
        </CodeBlock>
      </div>
      <div className="flex flex-col gap-2 w-[60%]">
        <div className="font-bold text-20px dark:text-white">Highlighted lines</div>
        <CodeBlock
          aria-label="Hello world"
          filename="Table.jsx"
          highlightedLinesNumbers={[1, 4]}
          language="jsx"
        >
          {code}
        </CodeBlock>
      </div>
      <div className="flex flex-col gap-2 w-[60%]">
        <div className="font-bold text-20px dark:text-white">Language switcher</div>
        <LanguageSwitcherDemo />
      </div>
      <div className="flex flex-col gap-2 w-[60%]">
        <div className="font-bold text-20px dark:text-white">Hidden line numbers</div>
        <CodeBlock
          aria-label="Hello world"
          filename="Table.jsx"
          hideLineNumbers
          language="jsx"
        >
          {code}
        </CodeBlock>
      </div>
    </div>
  );
};