

function changeimage(){
    const image =document.querySelector('#image')
    
    const url =prompt('please give url')
     const border = prompt('please give border')
     const width = prompt('please give width')
         const height = prompt ("please give heigth")
             const borderradius = prompt ('please give border radius')


    image.setAttribute('src',url)
    image.styel.border=`2px solid ${borderColor}`;
    image.styel.width='${width}px'
    image.style.height='${height}px'
    image.style.borderradius ='${borderRadius}px'
    

}