(function(window) {
    window.env = window.env || {};
  
    // Environment variables
    window["env"]["baseHost"] = "${PROD_BASE_HOST_WEBAPP}";
    window["env"]["basePort"] = "${PROD_BASE_PORT_WEBAPP}";
    window["env"]["trikiHost"] = "${TRIKI_HOST}";
    window["env"]["trikiPort"] = "${TRIKI_PORT}";
  })(this);
