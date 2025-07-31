(function($) {
  Drupal.behaviors.myBehavior = {
        attach: function (context, settings) {

            // Use context to filter the DOM to only the elements of interest,
            // and use once() to guarantee that our callback function processes
            // any given element one time at most, regardless of how many times
            // the behaviour itself is called (it is not sufficient in general
            // to assume an element will only ever appear in a single context).

            //$(window).once('dialogopened').on('dialog:aftercreate', function (event) {
              //  alert('hi');
            //});

            //const elements = once('my-once-id', '.slide__description');
            const elements = once('my-once-id', '.total');
            const next = once('my-twice-id','button.slick-next');
            var x = 1;
            // Initialize elements.
            //elements.forEach(el => el.innerHTML = 'processed');
            elements.forEach(function(item){
                //item.innerHTML = 'processed';
                //item.insertBefore($('.views-field-counter span'));
                //item.hide;
                //item.
                //item.insertAfter
            })
            //elements.each(function() {
            //})

            /*
            const elements = $(context).find(".slide__description").once("some-arbitrary-but-unique-key");
            elements.each(function () {
                // do something with the current element.
                $(this).innerHTML = 'processed';
            });
            once('myCustomBehavior', 'input.myCustomBehavior', context).forEach(
                function (element) {
                    //element.classList.add('processed');
                    element.innerHTML = 'processed';
                }
            );
             */
            //once('my').remove('.slide__description');

            $( document ).on( "ajaxComplete", function( event, xhr, settings ) {
                //console.log(settings.url);
                u = settings.url.substring(0,13);
                if(u=="/work/slides?") {
                    //$('body').css('background-color','#000');
                    $('.ui-widget-overlay').css('background-color','#999');
                    //$('.total').insertAfter($('.views-field-counter span'));
                }

                //console.log(u);
            } );

            if (typeof i == 'undefined') {
                var i;
            }

            //p = $(".slick .slick__slider .field--name-field-media-image .field__item").height();
            //console.log(p + ' hello ');

            $( "a" ).on( "click", function() {
                //alert( "Handler for `click` called." );
                i = $(this).attr('href').substring(17);
                console.log('slide: ' + i);
                localStorage.setItem('slide', i);
            } );
/**
            var s = $("#slick-views-work-page-page-2-1-slider, #slick-views-work-page-page-5-1-slider, .slick--view--work-page-page-2");

            s.on('init', function(slick) { // <-- Your code here was malformed
                p = $(window).height();
                $(".slick .slick__slider .field--name-field-media-image .field__item").height(p - 350);
                x = x + 1;
                //console.log(s);
                //s.slick('slickGoTo', 2);
                console.log(localStorage.getItem('slide'));

                if(x==2){
                    elements.forEach(function(item){
                        console.log(item);
                        $('.views-field-counter').append(' of ').append(item);
                    })
                }
            });

            s.slick({
                //arrows : true,
                initialSlide: localStorage.getItem('slide')-1
                //initialSlide: 2
            });
    **/

/*
            if (Drupal.Dialog.dialog != undefined) {
                console.log('dialog');
                //Drupal.Dialog.dialog.bind('remove', function () {
                    //window.location.reload();
                    //console.log('removed');
                //});
            }

 */


            /*
            $( "a" ).on( "click", function() {
                //alert( "Handler for `click` called." );
                //console.log('click');
                //console.log(this);
                console.log($(this).attr('href'));
                var s = $("#slick-views-work-page-page-2-1-slider");
                s.slick('slickGoTo', 2);
            } );
            */

            /*
            $( "a" ).on( "dialogopen", function( event, ui ) {
                console.log('dialog');
            } );

             */

            /*
            if (typeof s !== 'undefined') {
                //s.slick('slickSetOption', 'autoplaySpeed', 8000, true); // Set autoplaySpeed to 8 seconds.
                console.log('hi');
                //s.slick('slickGoTo', 4);
                //s.slick('initialSlide', 4);
                s.slick('slickGoTo', 2);
            }
             */
        }
    };

    $(document).ready(function() {

    });
})(jQuery);
