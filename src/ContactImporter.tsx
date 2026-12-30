import { FilefeedSheet, useFilefeed } from "@filefeed/react";
import type { Filefeed } from "@filefeed/react";

const config = {
  name: "Import contacts",
  slug: "contacts",
  fields: [
    { key: "firstName", type: "string", label: "First name", required: true },
    { key: "lastName", type: "string", label: "Last name", required: true },
    { key: "email", type: "email", label: "Email", required: true, unique: true },
    { key: "color", type: "string", label: "Color" },
  ],
} as const satisfies Filefeed.SheetConfig;

/** { firstName: string; lastName: string; email: string; color: string | null } */
export type Contact = Filefeed.RecordFor<typeof config>;

export function ContactImporter({ onImport }: { onImport: (contacts: Contact[]) => void }) {
  const { openPortal } = useFilefeed();

  return (
    <>
      <button onClick={openPortal}>Import contacts</button>
      <FilefeedSheet
        config={config}
        onSubmit={async ({ rows }) => {
          // Send the rows to your API here. Throw an error if saving fails:
          // the user sees its message and keeps their data.
          onImport(rows);
        }}
      />
    </>
  );
}
