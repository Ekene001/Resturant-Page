import foodImage from "./food.jpg";

export const homeContent = () => {
  const contentContainer = document.getElementById("content");
  const homeInfo = document.createElement("div");
  homeInfo.innerHTML = `<h1>My resturant page</h1> 
                        <img src="${foodImage}" alt="Food logo" width="500" height="400">
                        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Veniam,
                        totam! Nihil inventore, sunt numquam quod libero labore voluptates
                        molestias reiciendis amet ipsum sit nisi a vel quidem rem laudantium
                        quia possimus quo tenetur voluptatem voluptatibus commodi? Beatae sed
                        doloribus atque.</p>`;
  const homeOpeningHrs = document.createElement("div");
  homeOpeningHrs.innerHTML = ` <h2 class = 'opening-hours'> Opening Hours </h2>
    <p>Sunday: 8am - 8pm</p>
    <p>Monday: 8am - 8pm</p>
    <p>Tuesday: 8am - 8pm</p>
    <p>Wedensday: 8am - 8pm</p>`;

    const homeLocation = document.createElement("div");
    homeLocation.innerHTML = `<p>No 23 freenwich Street, nepal.</p>`

  contentContainer.append(homeInfo);
  homeInfo.append(homeOpeningHrs);
  homeInfo.append(homeLocation)
};
