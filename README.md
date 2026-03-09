# Profile Map Web Application

This is a React-based web application that provides an interactive map view of profiles, each with geographical location data. Users can view profiles, access detailed information, and interact with the map to locate profiles based on their location. The app also includes an admin panel to manage profiles and their data. All profile data is stored locally in a JSON file, without using a backend or database.
NOTE-  Wait the "In Map" page to load and don't change the page if the page is loading(working on this to handle this error).
## Features

### 1. **Home Page**
   - **Profile List**: Displays a list of profiles, showcasing images, names, and locations.
   - **Search Functionality**: Search bar to filter profiles by name.
   - **Responsive Design**: The app works on desktops, tablets, and smartphones.

### 2. **Profile Details Page**
   - Clicking on a profile opens a detailed view with:
     - Profile image.
     - Contact information (email, location).
     - Interests and skills.
     - A bio description.
   - **Show on Map**: A button that opens the profile's location on Google Maps.

### 3. **Admin Panel**
   - **Profile Data Management**: Admins can:
     - Add, edit, and delete profiles.
     - All profile data is managed in a local JSON file, allowing for a simple and database-free system.

### 4. **Map View**
   - For each profile, location is displayed with a clickable link to open the profile's location on Google Maps.
   - **Integrated Google Maps**: Clicking on "Show on Map" opens the profile's location on Google Maps in a new tab.

### 5. **Navbar**
   - Navigation links to:
     - **Home**: The main profile listing page.
     - **Admin**: The admin panel to manage profiles.
     - **Help**: Placeholder for future help page.
   - **Search Bar**: For profile search, located in the navbar.

### 6. **Responsive Layout**
   - Fully responsive design to ensure smooth user experience across all devices (mobile, tablet, desktop).

### 7. **Interactive Map**
   - Uses Google Maps to plot profiles' locations on an interactive map.
   - Each profile marker on the map is clickable, revealing the profile's information.

### 8. **Sticky Footer**
   - The footer is always at the bottom of the page, no matter the length of the content.

---

## Technologies Used

- **React**: For building the user interface.
- **React Bootstrap**: For styling and responsive design.
- **React Router**: For navigation between different pages of the app.
- **Go Maps API(Free Google Map API)**: For displaying profile locations on a map.
- **JSON**: Local storage of profile data (no backend or database required).

---

## Setup Instructions

To get started with this project:

### 1. Clone the Repository
```bash
git clone <repository_url>
cd <project_directory>
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run the Application
```bash
npm start
```
   This will start the app on `http://localhost:3000`.

---

## To Do
- **Improve SearchQuery and filters**: improving search function and add filter function in every page.
- **Improve Admin Panel**: Add more advanced features for profile management.
- **Profile Image Upload**: Implement functionality for users to upload their profile images.
- **Error Handling**: Handling error for when interaction between loading pages.
---

## License

This project is open-source and available under the [MIT License](LICENSE).

---