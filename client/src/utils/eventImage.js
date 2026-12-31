export function getEventImage(category) {

    switch (category) {

        case 'Technologie':
            return '/images/hackathon.jpg';

        case 'Robotique':
            return '/images/robotique.jpg';

        case 'Entrepreneuriat':
            return '/images/startup.jpg';

        case 'Sport':
            return '/images/sport.jpg';

        case 'Culture':
            return '/images/culture.jpg';

        default:
            return '/images/default-event.jpg';
    }
}