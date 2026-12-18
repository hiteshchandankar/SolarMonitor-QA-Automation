export class DateUtils {

    // Get current UTC date in yyyy-MM-dd format
    static getToday(): string {

        return new Date().toISOString().split('T')[0];
    }

    // Add or subtract days from a given date
    static addDays(
        date: string,
        days: number
    ): string {

        const result = new Date(
            `${date}T00:00:00.000Z`
        );

        result.setUTCDate(
            result.getUTCDate() + days
        );

        return result.toISOString().split('T')[0];
    }

    // Get past date from today
    static getPastDate(days: number): string {

        return this.addDays(
            this.getToday(),
            -days
        );
    }

    // Get future date from today
    static getFutureDate(days: number): string {

        return this.addDays(
            this.getToday(),
            days
        );
    }

    // Get difference between two dates in days
    static getDaysDifference(
        startDate: string,
        endDate: string
    ): number {

        const start = new Date(
            `${startDate}T00:00:00.000Z`
        );

        const end = new Date(
            `${endDate}T00:00:00.000Z`
        );

        const millisecondsPerDay =
            24 * 60 * 60 * 1000;

        return Math.round(
            (end.getTime() - start.getTime()) /
            millisecondsPerDay
        );
    }

    // Check whether date is within inclusive range
    static isDateWithinRange(
        date: string,
        startDate: string,
        endDate: string
    ): boolean {

        return date >= startDate &&
               date <= endDate;
    }
}