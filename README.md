# FileFeed importer starter

A small React app with [@filefeed/react](https://www.npmjs.com/package/@filefeed/react) set up. Import a CSV or Excel file and see the validated rows.

```bash
git clone https://github.com/filefeed/create-filefeed-react.git
cd create-filefeed-react
npm install
npm run dev
```

Open the address it prints, press **Import contacts** and drop `public/getting-started.csv`.

## Make it yours

Everything is in `src/ContactImporter.tsx`:

- `config.fields` lists the columns you want and their rules.
- `onSubmit` receives the rows, typed from those fields. Send them to your API there.

Read more in the [documentation](https://docs.filefeed.io/embedded-importers/react-sdk).
