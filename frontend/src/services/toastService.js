
class ToastService {
    constructor() {
        this.listeners = [];
    }


    subscribe(callback) {
        this.listeners.push(callback);


        return () => {
            this.listeners = this.listeners.filter(listener => listener !== callback);
        };
    }


    show(message, type = 'info', duration = 5000) {
        const toastData = {
            id: Date.now() + Math.random(),
            message,
            type,
            duration
        };

        this.listeners.forEach(callback => callback(toastData));
    }


    success(message, duration = 4000) {
        this.show(message, 'success', duration);
    }

    error(message, duration = 6000) {
        this.show(message, 'error', duration);
    }

    warning(message, duration = 5000) {
        this.show(message, 'warning', duration);
    }

    info(message, duration = 4000) {
        this.show(message, 'info', duration);
    }

    notification(message, duration = 7000) {
        this.show(message, 'notification', duration);
    }
}


const toastService = new ToastService();

export default toastService;


export const toast = {
    success: (message, duration) => toastService.success(message, duration),
    error: (message, duration) => toastService.error(message, duration),
    warning: (message, duration) => toastService.warning(message, duration),
    info: (message, duration) => toastService.info(message, duration),
    notification: (message, duration) => toastService.notification(message, duration)
};
