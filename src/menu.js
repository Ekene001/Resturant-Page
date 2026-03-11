export const menuContent = () => {
  const contentContainer = document.getElementById("content");
  const MenuInfo = document.createElement("div");
  MenuInfo.innerHTML = `<h1>Menu</h1> 
                        <div class="card">
                            <h1>Breakfast</h1>
                            <div class="box"></div>
                            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Veniam,
                            totam! Nihil inventore, sunt numquam quod libero labore voluptates
                            molestias reiciendis amet ipsum sit nisi a vel quidem rem laudantium
                            quia possimus quo tenetur voluptatem voluptatibus commodi? Beatae sed
                            doloribus atque.</p>
                            <p> $50 </p>
                            
                        </div>    
                        <div class="card">
                            <h1>Lunch</h1>
                            <div class="box"></div>
                            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Veniam,
                            totam! Nihil inventore, sunt numquam quod libero labore voluptates
                            molestias reiciendis amet ipsum sit nisi a vel quidem rem laudantium
                            quia possimus quo tenetur voluptatem voluptatibus commodi? Beatae sed
                            doloribus atque.</p>
                            <p> $60 </p>
                            
                        </div>    
                        <div class="card">
                            <h1>Dinner</h1>
                            <div class="box"></div>
                            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Veniam,
                            totam! Nihil inventore, sunt numquam quod libero labore voluptates
                            molestias reiciendis amet ipsum sit nisi a vel quidem rem laudantium
                            quia possimus quo tenetur voluptatem voluptatibus commodi? Beatae sed
                            doloribus atque.</p>
                            <p> $60 </p>
                            
                        </div>    
                        `;
                        
  contentContainer.append(MenuInfo);
};
