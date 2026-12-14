var portal = require('/lib/xp/portal');
var thymeleaf = require('/lib/thymeleaf');
var view = resolve('./base-url.page.html');

function handleGet(req) {

    var reqContent = portal.getContent();
    var params = {
        reqContent: reqContent,
        editable: req.mode == 'edit'
    };

    return {
        contentType: 'text/html',
        body: thymeleaf.render(view, params)
    };
}

exports.get = handleGet;
