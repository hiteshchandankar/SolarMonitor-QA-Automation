export class NumberUtils {

    // Convert formatted string into number
    static parseNumber(value: string): number {

        const cleanedValue = value
            .trim()
            .replace(/,/g, '')
            .replace(/%$/, '')
            .trim();

        if (
            cleanedValue === '' ||
            !/^-?\d+(\.\d+)?$/.test(cleanedValue)
        ) {
            throw new Error(
                `Invalid numerical value: "${value}"`
            );
        }

        const result = Number(cleanedValue);

        if (!Number.isFinite(result)) {
            throw new Error(
                `Unable to convert value: "${value}"`
            );
        }

        return result;
    }

    // Convert array of strings into numbers
    static parseNumbers(values: string[]): number[] {

        return values.map(value =>
            this.parseNumber(value)
        );
    }

    // Calculate sum
    static sum(values: number[]): number {

        return values.reduce(
            (total, value) => total + value,
            0
        );
    }

    // Calculate average
    static average(values: number[]): number {

        if (values.length === 0) {
            throw new Error(
                'Cannot calculate average of empty array'
            );
        }

        return this.sum(values) / values.length;
    }

    // Find maximum value
    static max(values: number[]): number {

        if (values.length === 0) {
            throw new Error(
                'Cannot find maximum of empty array'
            );
        }

        return Math.max(...values);
    }

    // Round number to specified decimal places
    static round(
        value: number,
        decimalPlaces: number = 2
    ): number {

        return Number(
            value.toFixed(decimalPlaces)
        );
    }

    // Compare values within allowed tolerance
    static isWithinTolerance(
        actual: number,
        expected: number,
        tolerance: number
    ): boolean {

        return Math.abs(actual - expected) <= tolerance;
    }
}