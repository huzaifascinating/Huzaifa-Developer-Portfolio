export const projectsData = [
    {
        id: 1,
        name: 'Reportify 2.0 :Advanced Report Generator tool',
        description: "I developed an advanced report generator tool that streamlines the report creation process. The platform, built using React and .NET, features a drag-and-drop interface with eight reusable components for flexible and efficient report design. It includes robust database connectivity, allowing any database to be linked to a specific report. The system automatically extracts tables, views, and stored procedures from the connected database—detecting columns from tables and views, as well as parameters from procedures. These columns and parameters can be dynamically dragged and dropped into the report layout, and when previewed, they are replaced with real-time data fetched directly from the database. By integrating MySQL for core operations, the system enables real-time data fetching and seamless report rendering, improving performance by 50%. The tool also supports full widget customization—including size, position, alignment, and styling—and provides export functionality in three formats: PDF, Excel, and HTML. Additionally, I developed GET and POST APIs in ASP.NET for saving and loading reports and widgets, reducing render times by 50%.",
        tools: ['React', '.NET', 'MySQL'],
        role: 'Full Stack Developer',
        code: '',
        demo: '',
    },
    {
        id: 2,
        name: 'Dawlance Digital Archive App',
        description: 'I developed a web-based digital archiving tool designed to efficiently manage seller invoice documents through a three-layered structured folder system. The application features a hierarchical organization of folders—Company → Year → Month—with dynamic folder creation and API-driven validation to prevent duplication. It includes an interactive file browsing interface that supports both grid and list views, enabling users to upload files, preview document details, and leverage AI-based metadata extraction for automation. The file upload process was engineered to automatically map PDFs to the correct folder path while formatting filenames as “company-year-month” for streamlined indexing and retrieval. Additionally, I integrated smart filters and sorters that allow global and contextual searches based on five key fields: company, year, month, document number, and vendor—powered by API-driven filtering. To ensure security and control, the UI supports password-protected deletions and bulk operations such as “Extract All” and “Download All” for managing document sets efficiently.',
        tools: ['React', 'Tailwind CSS',"TypeScript", "MySQL", ".NET"],
        role: 'Full Stack Developer',
        code: '',
        demo: '',
    },
    {
        id: 3,
        name: 'Resume Builder Web App (ReactJS)',
        description: 'I developed an interactive web application for creating and customizing professional resumes in real time. The platform features an intuitive interface that allows users to easily add, edit, and delete resume sections such as education, experience, and skills. A live preview system was implemented to instantly reflect user inputs in a printable resume format, providing a smooth and responsive editing experience. The application also includes a one-click PDF export feature for seamless resume downloads. Designed with a fully responsive layout, it ensures optimal usability across both desktop and mobile devices. The system architecture is built using modular React components with centralized state management, ensuring scalability, maintainability, and clean code organization.',
        tools: ['React', 'Bootstrap', 'CSS', 'Express', 'TypeScript'],
        code: '',
        role: 'Frontend Developer',
        demo: '',
    },
    {
        id: 4,
        name: 'GiveNTake - Donation Platform',
        description: "I developed GiveNtake, a mobile donation management application built with Flutter that connects donors with charitable organizations. The platform allows users to create, view, and manage donation posts, providing a seamless experience for both individuals and organizations. The “My Donation Posts” page mirrors the organization’s donation view but focuses on the donor’s contributions, dynamically fetching real-time data such as donor details, donation status, and timestamps through integrated APIs. The app also includes a feedback system that enables organizations to report impact metrics (such as people helped, feedback descriptions, and image uploads). Additionally, the campaign verification module allows organizations to validate and display verified donations through structured, data-driven interfaces. The system integrates the Google Maps API to extract and utilize donor locations for delivery coordination and location-based insights. With a clean, responsive UI and efficient API integration, GiveNtake streamlines donation tracking, enhances transparency, and strengthens engagement between donors and organizations.",
        tools: ['Flutter', 'NodeJS', 'Supabase', 'Google Maps Api'],
        code: '',
        demo: '',
        role: 'Frontend Developer',
    }
];