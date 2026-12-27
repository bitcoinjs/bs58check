'use strict';
import { sha256 } from '@noble/hashes/sha256';
import bs58checkBase from './base.js';
// SHA256(SHA256(buffer))
function sha256x2(buffer) {
    return sha256(sha256(buffer));
}
var bs58check = bs58checkBase(sha256x2);
export var encode = bs58check.encode, decode = bs58check.decode, decodeUnsafe = bs58check.decodeUnsafe;
export default bs58check;
