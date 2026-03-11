export const contactContent = () => {
  const contentContainer = document.getElementById("content");
  const contactInfo = document.createElement("div");
  contactInfo.innerHTML = `<h1>Contact</h1> 
                        <div class="contact-card">
                            <h3>Email</h3>
                            <p>playgadgets@yahoo.com</p>
                        </div>    
                        <div class="contact-card">
                            <h3>Location</h3>
                            <p>No 23 freenwich Street, nepal.</p>
                        </div>    
                        <div class="contact-card">
                            <h3>Phone Contact</h3>
                            <p>07037373737</p>
                        </div>    
                        `;
                        
  contentContainer.append(contactInfo);
};