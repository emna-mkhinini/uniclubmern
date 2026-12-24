export function getEventImage(category) {

    switch (category) {

        case 'Technologie':
            return '/images/hackathon.png';

        case 'Robotique':
            return '/images/robotique.png';

        case 'Entrepreneuriat':
            return '/images/startup.png';

        case 'Sport':
            return '/images/sport.png';

        case 'Culture':
            return '/images/culture.png';

        default:
            return '/images/default-event.png';
    }
}