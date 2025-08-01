(function (Drupal, $, once) {
    Drupal.behaviors.myfeature = {
        attach(context) {

            /**
             //Alternative way of getting the slide id
             // Attach click handler once
             const $thumbs = $(once('slickThumbClick', '.js-gallery-slick-view .gallery-thumb', context));
             $thumbs.on('click', function () {
             window.targetSlideIndex = $(this).data('index'); // use global or shared context
             console.log('Thumbnail clicked. Index:', window.targetSlideIndex);
             });
             **/

            $( ".view-work-main .view-content a" ).on( "click", function() {
                //i = $(this).attr('href').substring(17);
                i = $(this).data('index');
                localStorage.setItem('slide', i);
            } );

            // Handle dialog open once
            const htmlOnce = once('slickDialogCreate', document.documentElement);
            if (htmlOnce.length) {
                $(window).on('dialog:aftercreate', function (event, $element, settings) {
                    //console.log('dialog open');

                    const $modalContent = $('#drupal-modal');
                    const $slick = $modalContent.find('#slick-b86b72715f8');

                    i = localStorage.getItem('slide') - 1;

                    if (!$slick.length) {
                        console.warn('No #slick-lightbox found in #drupal-modal');
                        return;
                    }

                    $('.ui-dialog').css('z-index','9999');
                    $('.ui-widget-overlay').css('background-color','#111');
                    $slick.slick('slickGoTo', i);

                    /**
                     * for reference
                     */
                    /*
                    if (!$slick.hasClass('slick-initialized')) {
                        //don't think this bit gets used, just the else statement
                        $slick.slick({
                            infinite: true,
                            slidesToShow: 1,
                            slidesToScroll: 1
                        });

                        setTimeout(function () {
                            $slick.slick('slickGoTo', i);
                            //if (typeof window.targetSlideIndex !== 'undefined') {
                                //$slick.slick('slickGoTo', window.targetSlideIndex);
                                //window.targetSlideIndex = null;
                            //}
                        }, 100);
                    } else {
                        $slick.slick('slickGoTo', i);
                        //if (typeof window.targetSlideIndex !== 'undefined') {
                            //$slick.slick('slickGoTo', window.targetSlideIndex);
                            //window.targetSlideIndex = null;
                        //}
                    }
                    */
                });
            }

            /*
            $( document ).on( "ajaxComplete", function( event, xhr, settings ) {
                u = settings.url.substring(0,13);
                if(u=="/work/slides?") {
                }
            });
            */
        }
    };
})(Drupal, jQuery, once);
