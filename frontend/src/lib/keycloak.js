import Keycloak from 'keycloak-js';

const keycloakConfig = {
    url: 'http://localhost:8080',
    realm: 'insurance-realm',
    clientId: 'insurance-frontend',
};

const keycloak = new Keycloak(keycloakConfig);

export const initKeycloak = (onAuthenticatedCallback) => {
    keycloak
        .init({
            onLoad: 'login-required',
            checkLoginIframe: false,
        })
        .then((authenticated) => {
            if (authenticated) {
                onAuthenticatedCallback();
            } else {
                window.location.reload();
            }
        })
        .catch((err) => {
            console.error('Keycloak Init Error:', err);
        });
};

export const doLogin = keycloak.login;
export const doLogout = keycloak.logout;
export const getToken = () => keycloak.token;
export const getUserInfo = () => keycloak.tokenParsed;

export default keycloak;
