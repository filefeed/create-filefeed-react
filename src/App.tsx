import { useState } from "react";
import { ContactImporter } from "./ContactImporter";
import type { Contact } from "./ContactImporter";

export default function App() {
  const [contacts, setContacts] = useState<Contact[]>([]);

  return (
    <main>
      <h1>Contacts</h1>
      <p>Import a CSV or Excel file, match its columns, fix any errors and submit.</p>
      <div className="actions">
        <ContactImporter onImport={setContacts} />
        <a href="/getting-started.csv" download>
          Download a sample file
        </a>
      </div>

      {contacts.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>First name</th>
              <th>Last name</th>
              <th>Email</th>
              <th>Color</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((contact) => (
              <tr key={contact.email}>
                <td>{contact.firstName}</td>
                <td>{contact.lastName}</td>
                <td>{contact.email}</td>
                <td>{contact.color}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}
