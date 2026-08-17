   const loadHeader = () => {
       fetch('./header.html')
           .then(res => res.text())
           .then(data => {
               document.querySelector('#header_part').innerHTML = data;
           });
   };

   const loadFooter = () => {
       fetch('./footer.html')
           .then(res => res.text())
           .then(data => {
               document.querySelector('#footer_part').innerHTML = data;
           });
   };

   loadHeader();
   loadFooter();