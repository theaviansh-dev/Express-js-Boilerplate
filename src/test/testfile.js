import { describe, it } from 'mocha';
import app from '../server.js';
import request from 'supertest';

describe('Status Test:', function () {
    describe('Root route:', function () {
        it('It should be OK', function (done) {
            request(app).get('/').set('Accept', 'application/json').expect('Content-Type', /json/).expect(200, function(){
                process.exit();
            });
        });
    });
});