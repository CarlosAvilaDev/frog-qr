import er, { useState as sr, useRef as wr, useMemo as br, useCallback as J, useEffect as gr } from "react";
import { jsxs as or, jsx as X } from "react/jsx-runtime";
function yr(d) {
  return d && d.__esModule && Object.prototype.hasOwnProperty.call(d, "default") ? d.default : d;
}
var dr = { exports: {} };
(function(d, B) {
  var P = function() {
    var k = function(h, p) {
      var l = 236, v = 17, n = h, c = x[p], e = null, r = 0, u = null, o = [], g = {}, E = function(a, i) {
        r = n * 4 + 17, e = function(t) {
          for (var s = new Array(t), f = 0; f < t; f += 1) {
            s[f] = new Array(t);
            for (var w = 0; w < t; w += 1)
              s[f][w] = null;
          }
          return s;
        }(r), A(0, 0), A(r - 7, 0), A(0, r - 7), D(), L(), U(a, i), n >= 7 && S(a), u == null && (u = ar(n, c, o)), Q(u, i);
      }, A = function(a, i) {
        for (var t = -1; t <= 7; t += 1)
          if (!(a + t <= -1 || r <= a + t))
            for (var s = -1; s <= 7; s += 1)
              i + s <= -1 || r <= i + s || (0 <= t && t <= 6 && (s == 0 || s == 6) || 0 <= s && s <= 6 && (t == 0 || t == 6) || 2 <= t && t <= 4 && 2 <= s && s <= 4 ? e[a + t][i + s] = !0 : e[a + t][i + s] = !1);
      }, R = function() {
        for (var a = 0, i = 0, t = 0; t < 8; t += 1) {
          E(!0, t);
          var s = I.getLostPoint(g);
          (t == 0 || a > s) && (a = s, i = t);
        }
        return i;
      }, L = function() {
        for (var a = 8; a < r - 8; a += 1)
          e[a][6] == null && (e[a][6] = a % 2 == 0);
        for (var i = 8; i < r - 8; i += 1)
          e[6][i] == null && (e[6][i] = i % 2 == 0);
      }, D = function() {
        for (var a = I.getPatternPosition(n), i = 0; i < a.length; i += 1)
          for (var t = 0; t < a.length; t += 1) {
            var s = a[i], f = a[t];
            if (e[s][f] == null)
              for (var w = -2; w <= 2; w += 1)
                for (var C = -2; C <= 2; C += 1)
                  w == -2 || w == 2 || C == -2 || C == 2 || w == 0 && C == 0 ? e[s + w][f + C] = !0 : e[s + w][f + C] = !1;
          }
      }, S = function(a) {
        for (var i = I.getBCHTypeNumber(n), t = 0; t < 18; t += 1) {
          var s = !a && (i >> t & 1) == 1;
          e[Math.floor(t / 3)][t % 3 + r - 8 - 3] = s;
        }
        for (var t = 0; t < 18; t += 1) {
          var s = !a && (i >> t & 1) == 1;
          e[t % 3 + r - 8 - 3][Math.floor(t / 3)] = s;
        }
      }, U = function(a, i) {
        for (var t = c << 3 | i, s = I.getBCHTypeInfo(t), f = 0; f < 15; f += 1) {
          var w = !a && (s >> f & 1) == 1;
          f < 6 ? e[f][8] = w : f < 8 ? e[f + 1][8] = w : e[r - 15 + f][8] = w;
        }
        for (var f = 0; f < 15; f += 1) {
          var w = !a && (s >> f & 1) == 1;
          f < 8 ? e[8][r - f - 1] = w : f < 9 ? e[8][15 - f - 1 + 1] = w : e[8][15 - f - 1] = w;
        }
        e[r - 8][8] = !a;
      }, Q = function(a, i) {
        for (var t = -1, s = r - 1, f = 7, w = 0, C = I.getMaskFunction(i), y = r - 1; y > 0; y -= 2)
          for (y == 6 && (y -= 1); ; ) {
            for (var O = 0; O < 2; O += 1)
              if (e[s][y - O] == null) {
                var F = !1;
                w < a.length && (F = (a[w] >>> f & 1) == 1);
                var M = C(s, y - O);
                M && (F = !F), e[s][y - O] = F, f -= 1, f == -1 && (w += 1, f = 7);
              }
            if (s += t, s < 0 || r <= s) {
              s -= t, t = -t;
              break;
            }
          }
      }, j = function(a, i) {
        for (var t = 0, s = 0, f = 0, w = new Array(i.length), C = new Array(i.length), y = 0; y < i.length; y += 1) {
          var O = i[y].dataCount, F = i[y].totalCount - O;
          s = Math.max(s, O), f = Math.max(f, F), w[y] = new Array(O);
          for (var M = 0; M < w[y].length; M += 1)
            w[y][M] = 255 & a.getBuffer()[M + t];
          t += O;
          var q = I.getErrorCorrectPolynomial(F), $ = G(w[y], q.getLength() - 1), fr = $.mod(q);
          C[y] = new Array(q.getLength() - 1);
          for (var M = 0; M < C[y].length; M += 1) {
            var lr = M + fr.getLength() - C[y].length;
            C[y][M] = lr >= 0 ? fr.getAt(lr) : 0;
          }
        }
        for (var cr = 0, M = 0; M < i.length; M += 1)
          cr += i[M].totalCount;
        for (var ur = new Array(cr), ir = 0, M = 0; M < s; M += 1)
          for (var y = 0; y < i.length; y += 1)
            M < w[y].length && (ur[ir] = w[y][M], ir += 1);
        for (var M = 0; M < f; M += 1)
          for (var y = 0; y < i.length; y += 1)
            M < C[y].length && (ur[ir] = C[y][M], ir += 1);
        return ur;
      }, ar = function(a, i, t) {
        for (var s = b.getRSBlocks(a, i), f = Y(), w = 0; w < t.length; w += 1) {
          var C = t[w];
          f.put(C.getMode(), 4), f.put(C.getLength(), I.getLengthInBits(C.getMode(), a)), C.write(f);
        }
        for (var y = 0, w = 0; w < s.length; w += 1)
          y += s[w].dataCount;
        if (f.getLengthInBits() > y * 8)
          throw "code length overflow. (" + f.getLengthInBits() + ">" + y * 8 + ")";
        for (f.getLengthInBits() + 4 <= y * 8 && f.put(0, 4); f.getLengthInBits() % 8 != 0; )
          f.putBit(!1);
        for (; !(f.getLengthInBits() >= y * 8 || (f.put(l, 8), f.getLengthInBits() >= y * 8)); )
          f.put(v, 8);
        return j(f, s);
      };
      g.addData = function(a, i) {
        i = i || "Byte";
        var t = null;
        switch (i) {
          case "Numeric":
            t = z(a);
            break;
          case "Alphanumeric":
            t = Z(a);
            break;
          case "Byte":
            t = tr(a);
            break;
          case "Kanji":
            t = nr(a);
            break;
          default:
            throw "mode:" + i;
        }
        o.push(t), u = null;
      }, g.isDark = function(a, i) {
        if (a < 0 || r <= a || i < 0 || r <= i)
          throw a + "," + i;
        return e[a][i];
      }, g.getModuleCount = function() {
        return r;
      }, g.make = function() {
        if (n < 1) {
          for (var a = 1; a < 40; a++) {
            for (var i = b.getRSBlocks(a, c), t = Y(), s = 0; s < o.length; s++) {
              var f = o[s];
              t.put(f.getMode(), 4), t.put(f.getLength(), I.getLengthInBits(f.getMode(), a)), f.write(t);
            }
            for (var w = 0, s = 0; s < i.length; s++)
              w += i[s].dataCount;
            if (t.getLengthInBits() <= w * 8)
              break;
          }
          n = a;
        }
        E(!1, R());
      }, g.createTableTag = function(a, i) {
        a = a || 2, i = typeof i > "u" ? a * 4 : i;
        var t = "";
        t += '<table style="', t += " border-width: 0px; border-style: none;", t += " border-collapse: collapse;", t += " padding: 0px; margin: " + i + "px;", t += '">', t += "<tbody>";
        for (var s = 0; s < g.getModuleCount(); s += 1) {
          t += "<tr>";
          for (var f = 0; f < g.getModuleCount(); f += 1)
            t += '<td style="', t += " border-width: 0px; border-style: none;", t += " border-collapse: collapse;", t += " padding: 0px; margin: 0px;", t += " width: " + a + "px;", t += " height: " + a + "px;", t += " background-color: ", t += g.isDark(s, f) ? "#000000" : "#ffffff", t += ";", t += '"/>';
          t += "</tr>";
        }
        return t += "</tbody>", t += "</table>", t;
      }, g.createSvgTag = function(a, i, t, s) {
        var f = {};
        typeof arguments[0] == "object" && (f = arguments[0], a = f.cellSize, i = f.margin, t = f.alt, s = f.title), a = a || 2, i = typeof i > "u" ? a * 4 : i, t = typeof t == "string" ? { text: t } : t || {}, t.text = t.text || null, t.id = t.text ? t.id || "qrcode-description" : null, s = typeof s == "string" ? { text: s } : s || {}, s.text = s.text || null, s.id = s.text ? s.id || "qrcode-title" : null;
        var w = g.getModuleCount() * a + i * 2, C, y, O, F, M = "", q;
        for (q = "l" + a + ",0 0," + a + " -" + a + ",0 0,-" + a + "z ", M += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"', M += f.scalable ? "" : ' width="' + w + 'px" height="' + w + 'px"', M += ' viewBox="0 0 ' + w + " " + w + '" ', M += ' preserveAspectRatio="xMinYMin meet"', M += s.text || t.text ? ' role="img" aria-labelledby="' + V([s.id, t.id].join(" ").trim()) + '"' : "", M += ">", M += s.text ? '<title id="' + V(s.id) + '">' + V(s.text) + "</title>" : "", M += t.text ? '<description id="' + V(t.id) + '">' + V(t.text) + "</description>" : "", M += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>', M += '<path d="', O = 0; O < g.getModuleCount(); O += 1)
          for (F = O * a + i, C = 0; C < g.getModuleCount(); C += 1)
            g.isDark(O, C) && (y = C * a + i, M += "M" + y + "," + F + q);
        return M += '" stroke="transparent" fill="black"/>', M += "</svg>", M;
      }, g.createDataURL = function(a, i) {
        a = a || 2, i = typeof i > "u" ? a * 4 : i;
        var t = g.getModuleCount() * a + i * 2, s = i, f = t - i;
        return H(t, t, function(w, C) {
          if (s <= w && w < f && s <= C && C < f) {
            var y = Math.floor((w - s) / a), O = Math.floor((C - s) / a);
            return g.isDark(O, y) ? 0 : 1;
          } else
            return 1;
        });
      }, g.createImgTag = function(a, i, t) {
        a = a || 2, i = typeof i > "u" ? a * 4 : i;
        var s = g.getModuleCount() * a + i * 2, f = "";
        return f += "<img", f += ' src="', f += g.createDataURL(a, i), f += '"', f += ' width="', f += s, f += '"', f += ' height="', f += s, f += '"', t && (f += ' alt="', f += V(t), f += '"'), f += "/>", f;
      };
      var V = function(a) {
        for (var i = "", t = 0; t < a.length; t += 1) {
          var s = a.charAt(t);
          switch (s) {
            case "<":
              i += "&lt;";
              break;
            case ">":
              i += "&gt;";
              break;
            case "&":
              i += "&amp;";
              break;
            case '"':
              i += "&quot;";
              break;
            default:
              i += s;
              break;
          }
        }
        return i;
      }, pr = function(a) {
        var i = 1;
        a = typeof a > "u" ? i * 2 : a;
        var t = g.getModuleCount() * i + a * 2, s = a, f = t - a, w, C, y, O, F, M = {
          "██": "█",
          "█ ": "▀",
          " █": "▄",
          "  ": " "
        }, q = {
          "██": "▀",
          "█ ": "▀",
          " █": " ",
          "  ": " "
        }, $ = "";
        for (w = 0; w < t; w += 2) {
          for (y = Math.floor((w - s) / i), O = Math.floor((w + 1 - s) / i), C = 0; C < t; C += 1)
            F = "█", s <= C && C < f && s <= w && w < f && g.isDark(y, Math.floor((C - s) / i)) && (F = " "), s <= C && C < f && s <= w + 1 && w + 1 < f && g.isDark(O, Math.floor((C - s) / i)) ? F += " " : F += "█", $ += a < 1 && w + 1 >= f ? q[F] : M[F];
          $ += `
`;
        }
        return t % 2 && a > 0 ? $.substring(0, $.length - t - 1) + Array(t + 1).join("▀") : $.substring(0, $.length - 1);
      };
      return g.createASCII = function(a, i) {
        if (a = a || 1, a < 2)
          return pr(i);
        a -= 1, i = typeof i > "u" ? a * 2 : i;
        var t = g.getModuleCount() * a + i * 2, s = i, f = t - i, w, C, y, O, F = Array(a + 1).join("██"), M = Array(a + 1).join("  "), q = "", $ = "";
        for (w = 0; w < t; w += 1) {
          for (y = Math.floor((w - s) / a), $ = "", C = 0; C < t; C += 1)
            O = 1, s <= C && C < f && s <= w && w < f && g.isDark(y, Math.floor((C - s) / a)) && (O = 0), $ += O ? F : M;
          for (y = 0; y < a; y += 1)
            q += $ + `
`;
        }
        return q.substring(0, q.length - 1);
      }, g.renderTo2dContext = function(a, i) {
        i = i || 2;
        for (var t = g.getModuleCount(), s = 0; s < t; s++)
          for (var f = 0; f < t; f++)
            a.fillStyle = g.isDark(s, f) ? "black" : "white", a.fillRect(s * i, f * i, i, i);
      }, g;
    };
    k.stringToBytesFuncs = {
      default: function(h) {
        for (var p = [], l = 0; l < h.length; l += 1) {
          var v = h.charCodeAt(l);
          p.push(v & 255);
        }
        return p;
      }
    }, k.stringToBytes = k.stringToBytesFuncs.default, k.createStringToBytes = function(h, p) {
      var l = function() {
        for (var n = W(h), c = function() {
          var L = n.read();
          if (L == -1) throw "eof";
          return L;
        }, e = 0, r = {}; ; ) {
          var u = n.read();
          if (u == -1) break;
          var o = c(), g = c(), E = c(), A = String.fromCharCode(u << 8 | o), R = g << 8 | E;
          r[A] = R, e += 1;
        }
        if (e != p)
          throw e + " != " + p;
        return r;
      }(), v = 63;
      return function(n) {
        for (var c = [], e = 0; e < n.length; e += 1) {
          var r = n.charCodeAt(e);
          if (r < 128)
            c.push(r);
          else {
            var u = l[n.charAt(e)];
            typeof u == "number" ? (u & 255) == u ? c.push(u) : (c.push(u >>> 8), c.push(u & 255)) : c.push(v);
          }
        }
        return c;
      };
    };
    var m = {
      MODE_NUMBER: 1,
      MODE_ALPHA_NUM: 2,
      MODE_8BIT_BYTE: 4,
      MODE_KANJI: 8
    }, x = {
      L: 1,
      M: 0,
      Q: 3,
      H: 2
    }, N = {
      PATTERN000: 0,
      PATTERN001: 1,
      PATTERN010: 2,
      PATTERN011: 3,
      PATTERN100: 4,
      PATTERN101: 5,
      PATTERN110: 6,
      PATTERN111: 7
    }, I = function() {
      var h = [
        [],
        [6, 18],
        [6, 22],
        [6, 26],
        [6, 30],
        [6, 34],
        [6, 22, 38],
        [6, 24, 42],
        [6, 26, 46],
        [6, 28, 50],
        [6, 30, 54],
        [6, 32, 58],
        [6, 34, 62],
        [6, 26, 46, 66],
        [6, 26, 48, 70],
        [6, 26, 50, 74],
        [6, 30, 54, 78],
        [6, 30, 56, 82],
        [6, 30, 58, 86],
        [6, 34, 62, 90],
        [6, 28, 50, 72, 94],
        [6, 26, 50, 74, 98],
        [6, 30, 54, 78, 102],
        [6, 28, 54, 80, 106],
        [6, 32, 58, 84, 110],
        [6, 30, 58, 86, 114],
        [6, 34, 62, 90, 118],
        [6, 26, 50, 74, 98, 122],
        [6, 30, 54, 78, 102, 126],
        [6, 26, 52, 78, 104, 130],
        [6, 30, 56, 82, 108, 134],
        [6, 34, 60, 86, 112, 138],
        [6, 30, 58, 86, 114, 142],
        [6, 34, 62, 90, 118, 146],
        [6, 30, 54, 78, 102, 126, 150],
        [6, 24, 50, 76, 102, 128, 154],
        [6, 28, 54, 80, 106, 132, 158],
        [6, 32, 58, 84, 110, 136, 162],
        [6, 26, 54, 82, 110, 138, 166],
        [6, 30, 58, 86, 114, 142, 170]
      ], p = 1335, l = 7973, v = 21522, n = {}, c = function(e) {
        for (var r = 0; e != 0; )
          r += 1, e >>>= 1;
        return r;
      };
      return n.getBCHTypeInfo = function(e) {
        for (var r = e << 10; c(r) - c(p) >= 0; )
          r ^= p << c(r) - c(p);
        return (e << 10 | r) ^ v;
      }, n.getBCHTypeNumber = function(e) {
        for (var r = e << 12; c(r) - c(l) >= 0; )
          r ^= l << c(r) - c(l);
        return e << 12 | r;
      }, n.getPatternPosition = function(e) {
        return h[e - 1];
      }, n.getMaskFunction = function(e) {
        switch (e) {
          case N.PATTERN000:
            return function(r, u) {
              return (r + u) % 2 == 0;
            };
          case N.PATTERN001:
            return function(r, u) {
              return r % 2 == 0;
            };
          case N.PATTERN010:
            return function(r, u) {
              return u % 3 == 0;
            };
          case N.PATTERN011:
            return function(r, u) {
              return (r + u) % 3 == 0;
            };
          case N.PATTERN100:
            return function(r, u) {
              return (Math.floor(r / 2) + Math.floor(u / 3)) % 2 == 0;
            };
          case N.PATTERN101:
            return function(r, u) {
              return r * u % 2 + r * u % 3 == 0;
            };
          case N.PATTERN110:
            return function(r, u) {
              return (r * u % 2 + r * u % 3) % 2 == 0;
            };
          case N.PATTERN111:
            return function(r, u) {
              return (r * u % 3 + (r + u) % 2) % 2 == 0;
            };
          default:
            throw "bad maskPattern:" + e;
        }
      }, n.getErrorCorrectPolynomial = function(e) {
        for (var r = G([1], 0), u = 0; u < e; u += 1)
          r = r.multiply(G([1, _.gexp(u)], 0));
        return r;
      }, n.getLengthInBits = function(e, r) {
        if (1 <= r && r < 10)
          switch (e) {
            case m.MODE_NUMBER:
              return 10;
            case m.MODE_ALPHA_NUM:
              return 9;
            case m.MODE_8BIT_BYTE:
              return 8;
            case m.MODE_KANJI:
              return 8;
            default:
              throw "mode:" + e;
          }
        else if (r < 27)
          switch (e) {
            case m.MODE_NUMBER:
              return 12;
            case m.MODE_ALPHA_NUM:
              return 11;
            case m.MODE_8BIT_BYTE:
              return 16;
            case m.MODE_KANJI:
              return 10;
            default:
              throw "mode:" + e;
          }
        else if (r < 41)
          switch (e) {
            case m.MODE_NUMBER:
              return 14;
            case m.MODE_ALPHA_NUM:
              return 13;
            case m.MODE_8BIT_BYTE:
              return 16;
            case m.MODE_KANJI:
              return 12;
            default:
              throw "mode:" + e;
          }
        else
          throw "type:" + r;
      }, n.getLostPoint = function(e) {
        for (var r = e.getModuleCount(), u = 0, o = 0; o < r; o += 1)
          for (var g = 0; g < r; g += 1) {
            for (var E = 0, A = e.isDark(o, g), R = -1; R <= 1; R += 1)
              if (!(o + R < 0 || r <= o + R))
                for (var L = -1; L <= 1; L += 1)
                  g + L < 0 || r <= g + L || R == 0 && L == 0 || A == e.isDark(o + R, g + L) && (E += 1);
            E > 5 && (u += 3 + E - 5);
          }
        for (var o = 0; o < r - 1; o += 1)
          for (var g = 0; g < r - 1; g += 1) {
            var D = 0;
            e.isDark(o, g) && (D += 1), e.isDark(o + 1, g) && (D += 1), e.isDark(o, g + 1) && (D += 1), e.isDark(o + 1, g + 1) && (D += 1), (D == 0 || D == 4) && (u += 3);
          }
        for (var o = 0; o < r; o += 1)
          for (var g = 0; g < r - 6; g += 1)
            e.isDark(o, g) && !e.isDark(o, g + 1) && e.isDark(o, g + 2) && e.isDark(o, g + 3) && e.isDark(o, g + 4) && !e.isDark(o, g + 5) && e.isDark(o, g + 6) && (u += 40);
        for (var g = 0; g < r; g += 1)
          for (var o = 0; o < r - 6; o += 1)
            e.isDark(o, g) && !e.isDark(o + 1, g) && e.isDark(o + 2, g) && e.isDark(o + 3, g) && e.isDark(o + 4, g) && !e.isDark(o + 5, g) && e.isDark(o + 6, g) && (u += 40);
        for (var S = 0, g = 0; g < r; g += 1)
          for (var o = 0; o < r; o += 1)
            e.isDark(o, g) && (S += 1);
        var U = Math.abs(100 * S / r / r - 50) / 5;
        return u += U * 10, u;
      }, n;
    }(), _ = function() {
      for (var h = new Array(256), p = new Array(256), l = 0; l < 8; l += 1)
        h[l] = 1 << l;
      for (var l = 8; l < 256; l += 1)
        h[l] = h[l - 4] ^ h[l - 5] ^ h[l - 6] ^ h[l - 8];
      for (var l = 0; l < 255; l += 1)
        p[h[l]] = l;
      var v = {};
      return v.glog = function(n) {
        if (n < 1)
          throw "glog(" + n + ")";
        return p[n];
      }, v.gexp = function(n) {
        for (; n < 0; )
          n += 255;
        for (; n >= 256; )
          n -= 255;
        return h[n];
      }, v;
    }();
    function G(h, p) {
      if (typeof h.length > "u")
        throw h.length + "/" + p;
      var l = function() {
        for (var n = 0; n < h.length && h[n] == 0; )
          n += 1;
        for (var c = new Array(h.length - n + p), e = 0; e < h.length - n; e += 1)
          c[e] = h[e + n];
        return c;
      }(), v = {};
      return v.getAt = function(n) {
        return l[n];
      }, v.getLength = function() {
        return l.length;
      }, v.multiply = function(n) {
        for (var c = new Array(v.getLength() + n.getLength() - 1), e = 0; e < v.getLength(); e += 1)
          for (var r = 0; r < n.getLength(); r += 1)
            c[e + r] ^= _.gexp(_.glog(v.getAt(e)) + _.glog(n.getAt(r)));
        return G(c, 0);
      }, v.mod = function(n) {
        if (v.getLength() - n.getLength() < 0)
          return v;
        for (var c = _.glog(v.getAt(0)) - _.glog(n.getAt(0)), e = new Array(v.getLength()), r = 0; r < v.getLength(); r += 1)
          e[r] = v.getAt(r);
        for (var r = 0; r < n.getLength(); r += 1)
          e[r] ^= _.gexp(_.glog(n.getAt(r)) + c);
        return G(e, 0).mod(n);
      }, v;
    }
    var b = function() {
      var h = [
        // L
        // M
        // Q
        // H
        // 1
        [1, 26, 19],
        [1, 26, 16],
        [1, 26, 13],
        [1, 26, 9],
        // 2
        [1, 44, 34],
        [1, 44, 28],
        [1, 44, 22],
        [1, 44, 16],
        // 3
        [1, 70, 55],
        [1, 70, 44],
        [2, 35, 17],
        [2, 35, 13],
        // 4
        [1, 100, 80],
        [2, 50, 32],
        [2, 50, 24],
        [4, 25, 9],
        // 5
        [1, 134, 108],
        [2, 67, 43],
        [2, 33, 15, 2, 34, 16],
        [2, 33, 11, 2, 34, 12],
        // 6
        [2, 86, 68],
        [4, 43, 27],
        [4, 43, 19],
        [4, 43, 15],
        // 7
        [2, 98, 78],
        [4, 49, 31],
        [2, 32, 14, 4, 33, 15],
        [4, 39, 13, 1, 40, 14],
        // 8
        [2, 121, 97],
        [2, 60, 38, 2, 61, 39],
        [4, 40, 18, 2, 41, 19],
        [4, 40, 14, 2, 41, 15],
        // 9
        [2, 146, 116],
        [3, 58, 36, 2, 59, 37],
        [4, 36, 16, 4, 37, 17],
        [4, 36, 12, 4, 37, 13],
        // 10
        [2, 86, 68, 2, 87, 69],
        [4, 69, 43, 1, 70, 44],
        [6, 43, 19, 2, 44, 20],
        [6, 43, 15, 2, 44, 16],
        // 11
        [4, 101, 81],
        [1, 80, 50, 4, 81, 51],
        [4, 50, 22, 4, 51, 23],
        [3, 36, 12, 8, 37, 13],
        // 12
        [2, 116, 92, 2, 117, 93],
        [6, 58, 36, 2, 59, 37],
        [4, 46, 20, 6, 47, 21],
        [7, 42, 14, 4, 43, 15],
        // 13
        [4, 133, 107],
        [8, 59, 37, 1, 60, 38],
        [8, 44, 20, 4, 45, 21],
        [12, 33, 11, 4, 34, 12],
        // 14
        [3, 145, 115, 1, 146, 116],
        [4, 64, 40, 5, 65, 41],
        [11, 36, 16, 5, 37, 17],
        [11, 36, 12, 5, 37, 13],
        // 15
        [5, 109, 87, 1, 110, 88],
        [5, 65, 41, 5, 66, 42],
        [5, 54, 24, 7, 55, 25],
        [11, 36, 12, 7, 37, 13],
        // 16
        [5, 122, 98, 1, 123, 99],
        [7, 73, 45, 3, 74, 46],
        [15, 43, 19, 2, 44, 20],
        [3, 45, 15, 13, 46, 16],
        // 17
        [1, 135, 107, 5, 136, 108],
        [10, 74, 46, 1, 75, 47],
        [1, 50, 22, 15, 51, 23],
        [2, 42, 14, 17, 43, 15],
        // 18
        [5, 150, 120, 1, 151, 121],
        [9, 69, 43, 4, 70, 44],
        [17, 50, 22, 1, 51, 23],
        [2, 42, 14, 19, 43, 15],
        // 19
        [3, 141, 113, 4, 142, 114],
        [3, 70, 44, 11, 71, 45],
        [17, 47, 21, 4, 48, 22],
        [9, 39, 13, 16, 40, 14],
        // 20
        [3, 135, 107, 5, 136, 108],
        [3, 67, 41, 13, 68, 42],
        [15, 54, 24, 5, 55, 25],
        [15, 43, 15, 10, 44, 16],
        // 21
        [4, 144, 116, 4, 145, 117],
        [17, 68, 42],
        [17, 50, 22, 6, 51, 23],
        [19, 46, 16, 6, 47, 17],
        // 22
        [2, 139, 111, 7, 140, 112],
        [17, 74, 46],
        [7, 54, 24, 16, 55, 25],
        [34, 37, 13],
        // 23
        [4, 151, 121, 5, 152, 122],
        [4, 75, 47, 14, 76, 48],
        [11, 54, 24, 14, 55, 25],
        [16, 45, 15, 14, 46, 16],
        // 24
        [6, 147, 117, 4, 148, 118],
        [6, 73, 45, 14, 74, 46],
        [11, 54, 24, 16, 55, 25],
        [30, 46, 16, 2, 47, 17],
        // 25
        [8, 132, 106, 4, 133, 107],
        [8, 75, 47, 13, 76, 48],
        [7, 54, 24, 22, 55, 25],
        [22, 45, 15, 13, 46, 16],
        // 26
        [10, 142, 114, 2, 143, 115],
        [19, 74, 46, 4, 75, 47],
        [28, 50, 22, 6, 51, 23],
        [33, 46, 16, 4, 47, 17],
        // 27
        [8, 152, 122, 4, 153, 123],
        [22, 73, 45, 3, 74, 46],
        [8, 53, 23, 26, 54, 24],
        [12, 45, 15, 28, 46, 16],
        // 28
        [3, 147, 117, 10, 148, 118],
        [3, 73, 45, 23, 74, 46],
        [4, 54, 24, 31, 55, 25],
        [11, 45, 15, 31, 46, 16],
        // 29
        [7, 146, 116, 7, 147, 117],
        [21, 73, 45, 7, 74, 46],
        [1, 53, 23, 37, 54, 24],
        [19, 45, 15, 26, 46, 16],
        // 30
        [5, 145, 115, 10, 146, 116],
        [19, 75, 47, 10, 76, 48],
        [15, 54, 24, 25, 55, 25],
        [23, 45, 15, 25, 46, 16],
        // 31
        [13, 145, 115, 3, 146, 116],
        [2, 74, 46, 29, 75, 47],
        [42, 54, 24, 1, 55, 25],
        [23, 45, 15, 28, 46, 16],
        // 32
        [17, 145, 115],
        [10, 74, 46, 23, 75, 47],
        [10, 54, 24, 35, 55, 25],
        [19, 45, 15, 35, 46, 16],
        // 33
        [17, 145, 115, 1, 146, 116],
        [14, 74, 46, 21, 75, 47],
        [29, 54, 24, 19, 55, 25],
        [11, 45, 15, 46, 46, 16],
        // 34
        [13, 145, 115, 6, 146, 116],
        [14, 74, 46, 23, 75, 47],
        [44, 54, 24, 7, 55, 25],
        [59, 46, 16, 1, 47, 17],
        // 35
        [12, 151, 121, 7, 152, 122],
        [12, 75, 47, 26, 76, 48],
        [39, 54, 24, 14, 55, 25],
        [22, 45, 15, 41, 46, 16],
        // 36
        [6, 151, 121, 14, 152, 122],
        [6, 75, 47, 34, 76, 48],
        [46, 54, 24, 10, 55, 25],
        [2, 45, 15, 64, 46, 16],
        // 37
        [17, 152, 122, 4, 153, 123],
        [29, 74, 46, 14, 75, 47],
        [49, 54, 24, 10, 55, 25],
        [24, 45, 15, 46, 46, 16],
        // 38
        [4, 152, 122, 18, 153, 123],
        [13, 74, 46, 32, 75, 47],
        [48, 54, 24, 14, 55, 25],
        [42, 45, 15, 32, 46, 16],
        // 39
        [20, 147, 117, 4, 148, 118],
        [40, 75, 47, 7, 76, 48],
        [43, 54, 24, 22, 55, 25],
        [10, 45, 15, 67, 46, 16],
        // 40
        [19, 148, 118, 6, 149, 119],
        [18, 75, 47, 31, 76, 48],
        [34, 54, 24, 34, 55, 25],
        [20, 45, 15, 61, 46, 16]
      ], p = function(n, c) {
        var e = {};
        return e.totalCount = n, e.dataCount = c, e;
      }, l = {}, v = function(n, c) {
        switch (c) {
          case x.L:
            return h[(n - 1) * 4 + 0];
          case x.M:
            return h[(n - 1) * 4 + 1];
          case x.Q:
            return h[(n - 1) * 4 + 2];
          case x.H:
            return h[(n - 1) * 4 + 3];
          default:
            return;
        }
      };
      return l.getRSBlocks = function(n, c) {
        var e = v(n, c);
        if (typeof e > "u")
          throw "bad rs block @ typeNumber:" + n + "/errorCorrectionLevel:" + c;
        for (var r = e.length / 3, u = [], o = 0; o < r; o += 1)
          for (var g = e[o * 3 + 0], E = e[o * 3 + 1], A = e[o * 3 + 2], R = 0; R < g; R += 1)
            u.push(p(E, A));
        return u;
      }, l;
    }(), Y = function() {
      var h = [], p = 0, l = {};
      return l.getBuffer = function() {
        return h;
      }, l.getAt = function(v) {
        var n = Math.floor(v / 8);
        return (h[n] >>> 7 - v % 8 & 1) == 1;
      }, l.put = function(v, n) {
        for (var c = 0; c < n; c += 1)
          l.putBit((v >>> n - c - 1 & 1) == 1);
      }, l.getLengthInBits = function() {
        return p;
      }, l.putBit = function(v) {
        var n = Math.floor(p / 8);
        h.length <= n && h.push(0), v && (h[n] |= 128 >>> p % 8), p += 1;
      }, l;
    }, z = function(h) {
      var p = m.MODE_NUMBER, l = h, v = {};
      v.getMode = function() {
        return p;
      }, v.getLength = function(e) {
        return l.length;
      }, v.write = function(e) {
        for (var r = l, u = 0; u + 2 < r.length; )
          e.put(n(r.substring(u, u + 3)), 10), u += 3;
        u < r.length && (r.length - u == 1 ? e.put(n(r.substring(u, u + 1)), 4) : r.length - u == 2 && e.put(n(r.substring(u, u + 2)), 7));
      };
      var n = function(e) {
        for (var r = 0, u = 0; u < e.length; u += 1)
          r = r * 10 + c(e.charAt(u));
        return r;
      }, c = function(e) {
        if ("0" <= e && e <= "9")
          return e.charCodeAt(0) - 48;
        throw "illegal char :" + e;
      };
      return v;
    }, Z = function(h) {
      var p = m.MODE_ALPHA_NUM, l = h, v = {};
      v.getMode = function() {
        return p;
      }, v.getLength = function(c) {
        return l.length;
      }, v.write = function(c) {
        for (var e = l, r = 0; r + 1 < e.length; )
          c.put(
            n(e.charAt(r)) * 45 + n(e.charAt(r + 1)),
            11
          ), r += 2;
        r < e.length && c.put(n(e.charAt(r)), 6);
      };
      var n = function(c) {
        if ("0" <= c && c <= "9")
          return c.charCodeAt(0) - 48;
        if ("A" <= c && c <= "Z")
          return c.charCodeAt(0) - 65 + 10;
        switch (c) {
          case " ":
            return 36;
          case "$":
            return 37;
          case "%":
            return 38;
          case "*":
            return 39;
          case "+":
            return 40;
          case "-":
            return 41;
          case ".":
            return 42;
          case "/":
            return 43;
          case ":":
            return 44;
          default:
            throw "illegal char :" + c;
        }
      };
      return v;
    }, tr = function(h) {
      var p = m.MODE_8BIT_BYTE, l = k.stringToBytes(h), v = {};
      return v.getMode = function() {
        return p;
      }, v.getLength = function(n) {
        return l.length;
      }, v.write = function(n) {
        for (var c = 0; c < l.length; c += 1)
          n.put(l[c], 8);
      }, v;
    }, nr = function(h) {
      var p = m.MODE_KANJI, l = k.stringToBytesFuncs.SJIS;
      if (!l)
        throw "sjis not supported.";
      (function(c, e) {
        var r = l(c);
        if (r.length != 2 || (r[0] << 8 | r[1]) != e)
          throw "sjis not supported.";
      })("友", 38726);
      var v = l(h), n = {};
      return n.getMode = function() {
        return p;
      }, n.getLength = function(c) {
        return ~~(v.length / 2);
      }, n.write = function(c) {
        for (var e = v, r = 0; r + 1 < e.length; ) {
          var u = (255 & e[r]) << 8 | 255 & e[r + 1];
          if (33088 <= u && u <= 40956)
            u -= 33088;
          else if (57408 <= u && u <= 60351)
            u -= 49472;
          else
            throw "illegal char at " + (r + 1) + "/" + u;
          u = (u >>> 8 & 255) * 192 + (u & 255), c.put(u, 13), r += 2;
        }
        if (r < e.length)
          throw "illegal char at " + (r + 1);
      }, n;
    }, rr = function() {
      var h = [], p = {};
      return p.writeByte = function(l) {
        h.push(l & 255);
      }, p.writeShort = function(l) {
        p.writeByte(l), p.writeByte(l >>> 8);
      }, p.writeBytes = function(l, v, n) {
        v = v || 0, n = n || l.length;
        for (var c = 0; c < n; c += 1)
          p.writeByte(l[c + v]);
      }, p.writeString = function(l) {
        for (var v = 0; v < l.length; v += 1)
          p.writeByte(l.charCodeAt(v));
      }, p.toByteArray = function() {
        return h;
      }, p.toString = function() {
        var l = "";
        l += "[";
        for (var v = 0; v < h.length; v += 1)
          v > 0 && (l += ","), l += h[v];
        return l += "]", l;
      }, p;
    }, K = function() {
      var h = 0, p = 0, l = 0, v = "", n = {}, c = function(r) {
        v += String.fromCharCode(e(r & 63));
      }, e = function(r) {
        if (!(r < 0)) {
          if (r < 26)
            return 65 + r;
          if (r < 52)
            return 97 + (r - 26);
          if (r < 62)
            return 48 + (r - 52);
          if (r == 62)
            return 43;
          if (r == 63)
            return 47;
        }
        throw "n:" + r;
      };
      return n.writeByte = function(r) {
        for (h = h << 8 | r & 255, p += 8, l += 1; p >= 6; )
          c(h >>> p - 6), p -= 6;
      }, n.flush = function() {
        if (p > 0 && (c(h << 6 - p), h = 0, p = 0), l % 3 != 0)
          for (var r = 3 - l % 3, u = 0; u < r; u += 1)
            v += "=";
      }, n.toString = function() {
        return v;
      }, n;
    }, W = function(h) {
      var p = h, l = 0, v = 0, n = 0, c = {};
      c.read = function() {
        for (; n < 8; ) {
          if (l >= p.length) {
            if (n == 0)
              return -1;
            throw "unexpected end of file./" + n;
          }
          var r = p.charAt(l);
          if (l += 1, r == "=")
            return n = 0, -1;
          if (r.match(/^\s$/))
            continue;
          v = v << 6 | e(r.charCodeAt(0)), n += 6;
        }
        var u = v >>> n - 8 & 255;
        return n -= 8, u;
      };
      var e = function(r) {
        if (65 <= r && r <= 90)
          return r - 65;
        if (97 <= r && r <= 122)
          return r - 97 + 26;
        if (48 <= r && r <= 57)
          return r - 48 + 52;
        if (r == 43)
          return 62;
        if (r == 47)
          return 63;
        throw "c:" + r;
      };
      return c;
    }, T = function(h, p) {
      var l = h, v = p, n = new Array(h * p), c = {};
      c.setPixel = function(o, g, E) {
        n[g * l + o] = E;
      }, c.write = function(o) {
        o.writeString("GIF87a"), o.writeShort(l), o.writeShort(v), o.writeByte(128), o.writeByte(0), o.writeByte(0), o.writeByte(0), o.writeByte(0), o.writeByte(0), o.writeByte(255), o.writeByte(255), o.writeByte(255), o.writeString(","), o.writeShort(0), o.writeShort(0), o.writeShort(l), o.writeShort(v), o.writeByte(0);
        var g = 2, E = r(g);
        o.writeByte(g);
        for (var A = 0; E.length - A > 255; )
          o.writeByte(255), o.writeBytes(E, A, 255), A += 255;
        o.writeByte(E.length - A), o.writeBytes(E, A, E.length - A), o.writeByte(0), o.writeString(";");
      };
      var e = function(o) {
        var g = o, E = 0, A = 0, R = {};
        return R.write = function(L, D) {
          if (L >>> D)
            throw "length over";
          for (; E + D >= 8; )
            g.writeByte(255 & (L << E | A)), D -= 8 - E, L >>>= 8 - E, A = 0, E = 0;
          A = L << E | A, E = E + D;
        }, R.flush = function() {
          E > 0 && g.writeByte(A);
        }, R;
      }, r = function(o) {
        for (var g = 1 << o, E = (1 << o) + 1, A = o + 1, R = u(), L = 0; L < g; L += 1)
          R.add(String.fromCharCode(L));
        R.add(String.fromCharCode(g)), R.add(String.fromCharCode(E));
        var D = rr(), S = e(D);
        S.write(g, A);
        var U = 0, Q = String.fromCharCode(n[U]);
        for (U += 1; U < n.length; ) {
          var j = String.fromCharCode(n[U]);
          U += 1, R.contains(Q + j) ? Q = Q + j : (S.write(R.indexOf(Q), A), R.size() < 4095 && (R.size() == 1 << A && (A += 1), R.add(Q + j)), Q = j);
        }
        return S.write(R.indexOf(Q), A), S.write(E, A), S.flush(), D.toByteArray();
      }, u = function() {
        var o = {}, g = 0, E = {};
        return E.add = function(A) {
          if (E.contains(A))
            throw "dup key:" + A;
          o[A] = g, g += 1;
        }, E.size = function() {
          return g;
        }, E.indexOf = function(A) {
          return o[A];
        }, E.contains = function(A) {
          return typeof o[A] < "u";
        }, E;
      };
      return c;
    }, H = function(h, p, l) {
      for (var v = T(h, p), n = 0; n < p; n += 1)
        for (var c = 0; c < h; c += 1)
          v.setPixel(c, n, l(c, n));
      var e = rr();
      v.write(e);
      for (var r = K(), u = e.toByteArray(), o = 0; o < u.length; o += 1)
        r.writeByte(u[o]);
      return r.flush(), "data:image/gif;base64," + r;
    };
    return k;
  }();
  (function() {
    P.stringToBytesFuncs["UTF-8"] = function(k) {
      function m(x) {
        for (var N = [], I = 0; I < x.length; I++) {
          var _ = x.charCodeAt(I);
          _ < 128 ? N.push(_) : _ < 2048 ? N.push(
            192 | _ >> 6,
            128 | _ & 63
          ) : _ < 55296 || _ >= 57344 ? N.push(
            224 | _ >> 12,
            128 | _ >> 6 & 63,
            128 | _ & 63
          ) : (I++, _ = 65536 + ((_ & 1023) << 10 | x.charCodeAt(I) & 1023), N.push(
            240 | _ >> 18,
            128 | _ >> 12 & 63,
            128 | _ >> 6 & 63,
            128 | _ & 63
          ));
        }
        return N;
      }
      return m(k);
    };
  })(), function(k) {
    d.exports = k();
  }(function() {
    return P;
  });
})(dr);
var xr = dr.exports;
const vr = /* @__PURE__ */ yr(xr), mr = (d) => {
  try {
    const B = new URL(d);
    return B.protocol === "http:" || B.protocol === "https:";
  } catch {
    return !1;
  }
}, Cr = (d) => !d || d.startsWith("http://") || d.startsWith("https://") ? d : `https://${d}`, Er = (d) => {
  try {
    return new URL(d).protocol === "https:";
  } catch {
    return !1;
  }
}, Ar = (d, B = "H") => {
  const P = {
    L: 2953,
    M: 2331,
    Q: 1663,
    H: 1273
  };
  return d.length <= P[B];
}, Lr = (d, B = "H") => !d || d.trim() === "" ? "La URL no puede estar vacía" : mr(d) ? Ar(d, B) ? null : `La URL es demasiado larga para el nivel de corrección ${B}` : "La URL no es válida. Debe ser una URL completa (ej: https://example.com)", Mr = (d, B = {}) => {
  const { requireSecure: P = !1, autoFormat: k = !0, errorLevel: m = "H" } = B;
  let x = d;
  k && !d.startsWith("http") && (x = Cr(d));
  const N = Lr(x, m);
  return N ? { valid: !1, url: x, error: N } : P && !Er(x) ? {
    valid: !1,
    url: x,
    error: "Se requiere una URL segura (https://)"
  } : { valid: !0, url: x, error: null };
}, Rr = async (d, B = "png", P = 0.92) => {
  try {
    switch (B) {
      case "png":
        return d.toDataURL("image/png");
      case "jpeg":
        return d.toDataURL("image/jpeg", P);
      case "base64":
        return d.toDataURL("image/png").split(",")[1];
      case "blob":
        return await new Promise((k) => {
          d.toBlob((m) => k(m), "image/png");
        });
      case "svg":
        return console.warn("SVG export not fully implemented, returning PNG"), d.toDataURL("image/png");
      default:
        return d.toDataURL("image/png");
    }
  } catch (k) {
    return console.error("Error converting canvas:", k), null;
  }
}, hr = (d, B = "qr-code.png", P = "png", k = 0.92) => {
  try {
    const m = document.createElement("a"), x = P === "jpeg" ? "image/jpeg" : "image/png";
    m.download = B, m.href = d.toDataURL(x, k), m.click();
  } catch (m) {
    throw console.error("Error downloading canvas:", m), new Error("No se pudo descargar el QR");
  }
}, Tr = async (d) => {
  try {
    if (navigator.clipboard && "write" in navigator.clipboard) {
      const m = await new Promise((N) => {
        d.toBlob((I) => N(I), "image/png");
      });
      if (!m)
        throw new Error("No se pudo crear el blob de la imagen");
      const x = new ClipboardItem({ "image/png": m });
      await navigator.clipboard.write([x]);
      return;
    }
    const B = await new Promise((m) => {
      d.toBlob((x) => m(x), "image/png");
    });
    if (!B)
      throw new Error("No se pudo crear el blob de la imagen");
    const P = new Image(), k = URL.createObjectURL(B);
    await new Promise((m, x) => {
      P.onload = () => {
        const N = document.createElement("canvas");
        N.width = P.width, N.height = P.height;
        const I = N.getContext("2d");
        if (!I) {
          x(new Error("No se pudo crear contexto"));
          return;
        }
        I.drawImage(P, 0, 0), N.toBlob(async (_) => {
          if (!_) {
            x(new Error("No se pudo crear blob"));
            return;
          }
          try {
            const G = N.toDataURL("image/png"), b = document.createElement("textarea");
            b.value = G, b.style.position = "fixed", b.style.opacity = "0", document.body.appendChild(b), b.select();
            const Y = document.execCommand("copy");
            if (document.body.removeChild(b), !Y) {
              x(new Error("execCommand falló"));
              return;
            }
            m();
          } catch (G) {
            x(G);
          }
        }, "image/png"), URL.revokeObjectURL(k);
      }, P.onerror = () => {
        URL.revokeObjectURL(k), x(new Error("Error cargando imagen"));
      }, P.src = k;
    });
  } catch (B) {
    throw console.error("Error copying to clipboard:", B), navigator.clipboard ? window.location.protocol !== "https:" && window.location.hostname !== "localhost" ? new Error("Copiar al portapapeles requiere HTTPS. Usa el botón de descarga.") : new Error("No se pudo copiar al portapapeles. Intenta descargar la imagen.") : new Error("Tu navegador no soporta copiar al portapapeles. Usa el botón de descarga.");
  }
}, kr = (d, B = "png", P = 0.92) => {
  try {
    const k = B === "jpeg" ? "image/jpeg" : "image/png";
    return d.toDataURL(k, P).split(",")[1];
  } catch (k) {
    throw console.error("Error getting base64:", k), new Error("No se pudo obtener base64");
  }
}, _r = async (d, B = {}) => {
  const { format: P = "png", quality: k = 0.92, filename: m } = B;
  return m ? (hr(d, m, P === "jpeg" ? "jpeg" : "png", k), null) : await Rr(d, P, k);
}, Br = (d) => d < 0 || d > 1 ? (console.warn("Quality must be between 0 and 1, defaulting to 0.92"), 0.92) : d, Dr = (d) => ({
  png: "png",
  jpeg: "jpg",
  svg: "svg",
  base64: "txt",
  blob: "png"
})[d] || "png", Ir = (d = "png") => {
  const B = (/* @__PURE__ */ new Date()).getTime(), P = Dr(d);
  return `qr-code-${B}.${P}`;
}, Pr = (d) => {
  const [B, P] = sr(!1), [k, m] = sr(null), [x, N] = sr(null), [I, _] = sr(!1), G = wr(null), b = br(() => ({
    size: d.size ?? 400,
    logoSize: d.logoSize ?? 20,
    qrColor: d.qrColor ?? "#000000",
    bgColor: d.bgColor ?? "#ffffff",
    errorLevel: d.errorLevel ?? "H",
    padding: d.padding ?? 8,
    autoGenerate: d.autoGenerate ?? !0,
    validateUrl: d.validateUrl ?? !0,
    url: d.url,
    logoPath: d.logoPath,
    callbacks: d.callbacks
  }), [
    d.size,
    d.logoSize,
    d.qrColor,
    d.bgColor,
    d.errorLevel,
    d.padding,
    d.autoGenerate,
    d.validateUrl,
    d.url,
    d.logoPath,
    d.callbacks
  ]), Y = J(async (T) => await new Promise((H, h) => {
    const p = new Image();
    p.onload = () => H(p), p.onerror = () => h(new Error(`No se pudo cargar la imagen: ${T}`)), p.src = T;
  }), []), z = J(() => {
    try {
      const T = document.createElement("canvas");
      if (T.style.maxWidth = "100%", T.style.height = "auto", T.style.border = "1px solid #ddd", T.style.borderRadius = "8px", T.style.display = "block", T.style.margin = "0 auto", T.getContext("2d") == null)
        throw new Error("No se pudo crear contexto 2D");
      return T;
    } catch (T) {
      return console.error("Error creando canvas:", T), null;
    }
  }, []), Z = J(async () => {
    var T, H, h, p, l, v, n, c, e, r;
    P(!0), m(null), _(!1), (H = (T = b.callbacks) == null ? void 0 : T.onLoadStart) == null || H.call(T);
    try {
      if (b.validateUrl) {
        const U = {
          autoFormat: !0,
          errorLevel: b.errorLevel
        }, Q = Mr(b.url, U);
        if (!Q.valid) {
          const j = Q.error ?? "URL inválida";
          throw m(j), (p = (h = b.callbacks) == null ? void 0 : h.onValidationError) == null || p.call(h, j), new Error(j);
        }
        Q.url !== b.url && console.log(`URL formateada: ${Q.url}`);
      }
      if (b.url === void 0 || b.url.trim() === "")
        throw new Error("URL es requerida");
      if (typeof vr > "u")
        throw new Error("Librería qrcode no disponible");
      const u = z();
      if (u == null)
        throw new Error("No se pudo crear el canvas");
      const o = u.getContext("2d");
      if (o == null)
        throw new Error("No se pudo obtener contexto 2D del canvas");
      let g = null;
      if (b.logoPath !== void 0)
        try {
          g = await Y(b.logoPath);
        } catch {
          console.warn("Logo no se pudo cargar, continuando sin él");
        }
      const E = vr(0, b.errorLevel);
      E.addData(b.url), E.make();
      const A = E.getModuleCount(), R = Math.floor(b.size / (A + 4)), L = R * 2, D = A * R + L * 2;
      u.width = D, u.height = D, o.clearRect(0, 0, D, D), o.fillStyle = b.bgColor, o.fillRect(0, 0, D, D);
      let S = null;
      if (g != null) {
        const U = Math.floor(D * b.logoSize / 100), Q = (D - U) / 2, j = (D - U) / 2;
        S = {
          x: Q - b.padding,
          y: j - b.padding,
          width: U + b.padding * 2,
          height: U + b.padding * 2
        };
      }
      o.fillStyle = b.qrColor;
      for (let U = 0; U < A; U++)
        for (let Q = 0; Q < A; Q++)
          if (E.isDark(U, Q)) {
            const j = L + Q * R, ar = L + U * R;
            let V = !0;
            S != null && j < S.x + S.width && j + R > S.x && ar < S.y + S.height && ar + R > S.y && (V = !1), V && o.fillRect(j, ar, R, R);
          }
      if (g != null && S != null) {
        const U = Math.floor(D * b.logoSize / 100), Q = (D - U) / 2, j = (D - U) / 2;
        o.fillStyle = b.bgColor, o.fillRect(S.x, S.y, S.width, S.height), o.drawImage(g, Q, j, U, U);
      }
      N(u), _(!0), (v = (l = b.callbacks) == null ? void 0 : l.onGenerate) == null || v.call(l, u);
    } catch (u) {
      const o = u instanceof Error ? u.message : "Error desconocido";
      m(o), console.error("Error generando QR:", u), u instanceof Error && ((c = (n = b.callbacks) == null ? void 0 : n.onError) == null || c.call(n, u)), N(null);
    } finally {
      P(!1), (r = (e = b.callbacks) == null ? void 0 : e.onLoadEnd) == null || r.call(e);
    }
  }, [
    b.url,
    b.logoPath,
    b.size,
    b.logoSize,
    b.qrColor,
    b.bgColor,
    b.errorLevel,
    b.padding,
    b.validateUrl,
    b.callbacks,
    Y,
    z
  ]), tr = J((T = "qr-code.png") => {
    if (x == null) {
      console.error("No se puede descargar: canvas no disponible");
      return;
    }
    try {
      hr(x, T);
    } catch (H) {
      console.error("Error al descargar:", H), m("No se pudo descargar el QR");
    }
  }, [x]), nr = J(async (T) => {
    if (x == null)
      return console.error("No se puede exportar: canvas no disponible"), null;
    try {
      const H = Br(T.quality ?? 0.92);
      return await _r(x, { ...T, quality: H });
    } catch (H) {
      return console.error("Error al exportar:", H), m("No se pudo exportar el QR"), null;
    }
  }, [x]), rr = J(async () => {
    if (x == null)
      throw new Error("No se puede copiar: canvas no disponible");
    try {
      await Tr(x);
    } catch (T) {
      console.error("Error al copiar:", T);
      const H = T instanceof Error ? T.message : "No se pudo copiar al portapapeles";
      throw m(H), T;
    }
  }, [x]), K = J((T = "png") => {
    if (x == null)
      return console.error("No se puede obtener base64: canvas no disponible"), null;
    try {
      return kr(x, T);
    } catch (H) {
      return console.error("Error obteniendo base64:", H), m("No se pudo obtener base64"), null;
    }
  }, [x]), W = J(() => {
    x != null && G.current != null && (G.current.innerHTML = "", G.current.appendChild(x));
  }, [x]);
  return gr(() => {
    if (b.autoGenerate && b.url !== void 0) {
      const T = setTimeout(() => {
        Z();
      }, 100);
      return () => clearTimeout(T);
    }
  }, [b.url, b.logoPath, b.autoGenerate, Z]), gr(() => {
    x != null && I && W();
  }, [x, I, W]), {
    containerRef: G,
    canvasRef: G,
    generateQR: Z,
    downloadQR: tr,
    exportAs: nr,
    copyToClipboard: rr,
    getBase64: K,
    loading: B,
    error: k,
    canvasElement: x,
    qrGenerated: I
  };
}, Or = ({
  url: d,
  logoPath: B,
  size: P = 400,
  logoSize: k = 20,
  qrColor: m = "#000000",
  bgColor: x = "#ffffff",
  errorLevel: N = "H",
  padding: I = 8,
  autoGenerate: _ = !0,
  validateUrl: G = !0,
  callbacks: b,
  className: Y = "",
  style: z = {},
  showDownloadButton: Z = !0,
  showCopyButton: tr = !0,
  downloadButtonText: nr = "Descargar QR",
  copyButtonText: rr = "Copiar al portapapeles",
  downloadButton: K,
  // ← Prop personalizado
  copyButton: W
  // ← Prop personalizado
}) => {
  const {
    containerRef: T,
    generateQR: H,
    downloadQR: h,
    copyToClipboard: p,
    loading: l,
    error: v,
    qrGenerated: n
  } = Pr({
    url: d,
    logoPath: B,
    size: P,
    logoSize: k,
    qrColor: m,
    bgColor: x,
    errorLevel: N,
    padding: I,
    autoGenerate: _,
    validateUrl: G,
    callbacks: b
  }), [c, e] = er.useState(!1), [r, u] = er.useState(null), o = async () => {
    try {
      u(null), await p(), e(!0), setTimeout(() => e(!1), 2e3);
    } catch (L) {
      const D = L instanceof Error ? L.message : "Error al copiar. Usa el botón de descarga.";
      u(D), console.error("Error copiando:", L), setTimeout(() => u(null), 4e3);
    }
  }, g = /* @__PURE__ */ X(
    "button",
    {
      onClick: () => h(),
      style: {
        padding: "0.5rem 1rem",
        backgroundColor: "#3b82f6",
        color: "white",
        border: "none",
        borderRadius: "0.375rem",
        cursor: "pointer",
        fontSize: "0.875rem",
        fontWeight: "500",
        transition: "background-color 0.2s"
      },
      onMouseEnter: (L) => {
        L.currentTarget.style.backgroundColor = "#2563eb";
      },
      onMouseLeave: (L) => {
        L.currentTarget.style.backgroundColor = "#3b82f6";
      },
      children: nr
    }
  ), E = /* @__PURE__ */ X(
    "button",
    {
      onClick: o,
      disabled: c,
      style: {
        padding: "0.5rem 1rem",
        backgroundColor: c ? "#10b981" : "#6366f1",
        color: "white",
        border: "none",
        borderRadius: "0.375rem",
        cursor: c ? "default" : "pointer",
        fontSize: "0.875rem",
        fontWeight: "500",
        transition: "background-color 0.2s",
        opacity: c ? 0.8 : 1
      },
      onMouseEnter: (L) => {
        c || (L.currentTarget.style.backgroundColor = "#4f46e5");
      },
      onMouseLeave: (L) => {
        c || (L.currentTarget.style.backgroundColor = "#6366f1");
      },
      children: c ? "✓ ¡Copiado!" : rr
    }
  ), A = () => K ? er.isValidElement(K) ? er.cloneElement(K, {
    onClick: (L) => {
      K.props.onClick && K.props.onClick(L), h();
    }
  }) : K : g, R = () => W ? er.isValidElement(W) ? er.cloneElement(W, {
    onClick: async (L) => {
      W.props.onClick && W.props.onClick(L), await o();
    },
    disabled: c
  }) : W : E;
  return /* @__PURE__ */ or(
    "div",
    {
      className: `qr-generator-container ${Y}`,
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "1rem",
        padding: "1rem",
        ...z
      },
      children: [
        /* @__PURE__ */ or(
          "div",
          {
            ref: T,
            style: {
              minHeight: P,
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            },
            children: [
              l && /* @__PURE__ */ X("div", { style: { textAlign: "center" }, children: /* @__PURE__ */ X("p", { children: "Generando código QR..." }) }),
              v && !l && /* @__PURE__ */ X(
                "div",
                {
                  style: {
                    color: "#dc2626",
                    padding: "1rem",
                    backgroundColor: "#fee2e2",
                    borderRadius: "0.5rem",
                    textAlign: "center"
                  },
                  children: /* @__PURE__ */ or("p", { children: [
                    /* @__PURE__ */ X("strong", { children: "Error:" }),
                    " ",
                    v
                  ] })
                }
              )
            ]
          }
        ),
        r && /* @__PURE__ */ X(
          "div",
          {
            style: {
              color: "#d97706",
              padding: "0.75rem",
              backgroundColor: "#fef3c7",
              borderRadius: "0.5rem",
              textAlign: "center",
              fontSize: "0.875rem",
              width: "100%",
              maxWidth: "400px",
              animation: "fadeIn 0.3s ease-in"
            },
            children: /* @__PURE__ */ or("p", { children: [
              "⚠️ ",
              r
            ] })
          }
        ),
        n && !l && !v && /* @__PURE__ */ or(
          "div",
          {
            style: {
              display: "flex",
              gap: "0.5rem",
              flexWrap: "wrap",
              justifyContent: "center"
            },
            children: [
              Z && A(),
              tr && R(),
              !_ && /* @__PURE__ */ X(
                "button",
                {
                  onClick: () => void H(),
                  style: {
                    padding: "0.5rem 1rem",
                    backgroundColor: "#8b5cf6",
                    color: "white",
                    border: "none",
                    borderRadius: "0.375rem",
                    cursor: "pointer",
                    fontSize: "0.875rem",
                    fontWeight: "500",
                    transition: "background-color 0.2s"
                  },
                  onMouseEnter: (L) => {
                    L.currentTarget.style.backgroundColor = "#7c3aed";
                  },
                  onMouseLeave: (L) => {
                    L.currentTarget.style.backgroundColor = "#8b5cf6";
                  },
                  children: "Regenerar QR"
                }
              )
            ]
          }
        )
      ]
    }
  );
};
export {
  Or as QRCodeGenerator,
  Or as QRCodeGeneratorDefault,
  Rr as canvasToFormat,
  Tr as copyCanvasToClipboard,
  hr as downloadCanvas,
  _r as exportCanvas,
  Cr as formatUrl,
  Ir as generateFilename,
  kr as getBase64FromCanvas,
  Dr as getFileExtension,
  Lr as getValidationError,
  Er as isSecureUrl,
  Ar as isValidQRDataLength,
  mr as isValidUrl,
  Pr as useQRGenerator,
  Br as validateQuality,
  Mr as validateUrl
};
//# sourceMappingURL=index.js.map
