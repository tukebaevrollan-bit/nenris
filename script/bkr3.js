 ymaps.ready(init);
    function init(){
        var myMap = new ymaps.Map("map", {
            center: [43.199988, 76.633987], // Координаты Каскелена
            zoom: 15
        });
        
        var myPlacemark = new ymaps.Placemark([43.199988, 76.633987], {
            balloonContent: 'Наш уютный офис'
        }, {
            preset: 'islands#dotIcon',
            iconColor: '#00d9ff'
        });
        
        myMap.geoObjects.add(myPlacemark);
    }