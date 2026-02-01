//Why multiple-cucumber-html-reporter.d.ts:
// This was necessary because:

// 1. @types/multiple-cucumber-html-reporter doesn't exist in npm
// 2. The multiple-cucumber-html-reporter package is written in JavaScript and doesn't include TypeScript definitions
// 3. Without type definitions, TypeScript can't understand the package's API, causing compilation errors
// 4. Creating custom type definitions (.d.ts file) is the standard solution when official types don't exist
// This file provides TypeScript with the information it needs about the package's structure and methods.

declare module 'multiple-cucumber-html-reporter' {
  interface ReportOptions {
    /** Path to JSON output folder */
    jsonDir: string;
    /** Destination for the HTML report */
    reportPath: string;
    /** Name of the report */
    reportName?: string;
    /** Title of the page */
    pageTitle?: string;
    /** Display duration in the report */
    displayDuration?: boolean;
    /** Display retry attempts */
    displayReportTime?: boolean;
    /** Disable the log */
    disableLog?: boolean;
    /** Open the report automatically */
    openReportInBrowser?: boolean;
    /** Save collected JSON to disk */
    saveCollectedJSON?: boolean;
    /** Page footer */
    pageFooter?: string;
    /** Custom CSS */
    customStyle?: string;
    /** Override report template */
    overrideStyle?: string;
    /** Metadata information */
    metadata?: {
      browser?: {
        name?: string;
        version?: string;
      };
      device?: string;
      platform?: {
        name?: string;
        version?: string;
      };
    };
    /** Custom data to be displayed */
    customData?: {
      title?: string;
      data?: Array<{
        label: string;
        value: string;
      }>;
    };
  }

  interface Reporter {
    /** Generate the HTML report */
    generate(options: ReportOptions): void;
  }

  const reporter: Reporter;
  export = reporter;
}