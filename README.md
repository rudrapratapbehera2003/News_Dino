Simple News Reader Application
This project is a straightforward news reader application designed to display categorized news articles. While currently using hardcoded JSON data for development and demonstration, the architecture is prepared for quick integration with any external news API.

Features:
- Categorized Navigation: Easily switch between different news sections using the navigation bar.
- Simple and Clean Interface: A user-friendly layout focused on article readability.
- API Ready Structure: The core logic is structured to easily integrate an external API for live data in the future.

Installation and Setup:
- To run this application locally, you'll need Node.js installed. Follow these simple steps:
- Open the Project: Open the main application folder in your Integrated Development Environment (IDE) or command line.

Install Dependencies: 
- Download the necessary Node modules by running the following command:
npm install


Run the Server: Start the local development server.
npm run start

- The application should now be running and accessible in your web browser.

Available Categories
The application's navigation bar provides quick access to the following news sections:
- Technology
- Business
- Entertainment
- Sports

Data Source Notes (Important):
- The application is currently configured to read data from a hardcoded JSON file.
- This was implemented because the external API's validity had expired. You will find the API fetching code commented out within the News.js file. To transition to a live data source:

Obtain a valid API key from your preferred news provider.
- Uncomment the API fetching logic inside News.js.
- Insert your new API key into the relevant code section.

Clone the repository:
git clone https://github.com/rudrapratapbehera2003/News_Dino.git
