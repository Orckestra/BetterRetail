import { StorageFactory } from '../../Typescript/Storage/StorageFactory';
import { StoragePolyfill } from '../../Typescript/Storage/StoragePolyFill';
import { StorageType } from '../../Typescript/Storage/StorageType';

describe('WHEN trying to create client-side storage that is not supported', () => {
    it('SHOULD throw', () => {
        // Arrange
        // Act
        // Assert
        expect(() => {
            StorageFactory.create(<any>'nope', <any>{ name: '' });
        }).toThrow();
    });
});

describe('WHEN trying to create client-side storage that is supported', () => {
    it('SHOULD not throw', () => {
        // Arrange
        // Act
        // Assert
        expect(() => {
            StorageFactory.create(StorageType.localStorage, <any>{ name: '' });
        }).not.toThrow();
    });
});

describe('WHEN localStorage is not supported', () => {
    it('SHOULD return the localStorage polyfill', () => {
        // Arrange
        var expected: Storage = undefined,
            actual: Storage = null;

        spyOn(StoragePolyfill, 'create');

        // Act
        actual = StorageFactory.create(StorageType.localStorage, <any>{ name: '' });

        // Assert
        expect(StoragePolyfill.create).toHaveBeenCalled();
    });
});

describe('WHEN localStorage is supported but disabled', () => {
    it('SHOULD return the localStorage polyfill', () => {
        // Arrange
        var windowMock: any = {
            name: '',
            localStorage: {
                setItem: function(key: string, data: string) {
                    throw { name: 'SomethingHorribleException', message: 'Uh oh' };
                }
            }
        },
            expected: Storage = undefined,
            actual: Storage = null;
            spyOn(StoragePolyfill, 'create');

        // Act
        actual = StorageFactory.create(StorageType.localStorage, windowMock);

        // Assert
        expect(StoragePolyfill.create).toHaveBeenCalled();
    });
});

describe('WHEN localStorage is supported and not disabled', () => {
    it('SHOULD return localStorage', () => {
        // Arrange
        var windowMock: any = {
            localStorage: {
                setItem: function(key: string, data: string) {
                    console.log('set item');
                },

                removeItem: function(key: string) {
                    console.log('remove item');
                }
            }
        },
            expected = windowMock.localStorage,
            actual: Storage = null;

        // Act
        actual = StorageFactory.create(StorageType.localStorage, windowMock);

        // Assert
        expect(expected).toEqual(actual);
    });
});

describe('WHEN sessionStorage is supported and not disabled', () => {
    it('SHOULD return sessionStorage', () => {
        // Arrange
        var windowMock: any = {
            sessionStorage: {
                setItem: function(key: string, data: string) {
                    console.log('set item');
                },

                removeItem: function(key: string) {
                    console.log('remove item');
                }
            }
        },
            expected = windowMock.sessionStorage,
            actual: Storage = null;

        // Act
        actual = StorageFactory.create(StorageType.sessionStorage, windowMock);

        // Assert
        expect(expected).toEqual(actual);
    });
});

describe('WHEN sessionStorage is not supported', () => {
    it('SHOULD return the sessionStorage polyfill', () => {
        // Arrange
        var actual: Storage = null,
        window: any = { name: ''};

        spyOn(StoragePolyfill, 'create');
        // Act
        actual = StorageFactory.create(StorageType.sessionStorage, window);

        // Assert
        expect(StoragePolyfill.create).toHaveBeenCalledWith(window, StorageType.sessionStorage);
    });
});

describe('WHEN sessionStorage is supported but disabled', () => {
    it('SHOULD return the sessionStorage polyfill', () => {
        // Arrange
        var windowMock: any = {
            name: '',
            sessionStorage: {
                setItem: function(key: string, data: string) {
                    throw { name: 'SomethingHorribleException', message: 'Uh oh' };
                }
            }
        },
            actual: Storage = null;
            spyOn(StoragePolyfill, 'create');

        // Act
        actual = StorageFactory.create(StorageType.sessionStorage, windowMock);

        // Assert
        expect(StoragePolyfill.create).toHaveBeenCalledWith(windowMock, StorageType.sessionStorage);
    });
});
