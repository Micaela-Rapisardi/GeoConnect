import cds from '@sap/cds';

export default function publicAuth(req, res, next) {
    cds.context.user = cds.User.anonymous;
    next();
}