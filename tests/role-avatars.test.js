var fso = new ActiveXObject("Scripting.FileSystemObject");
var repositoryRoot = fso.GetParentFolderName(fso.GetParentFolderName(WScript.ScriptFullName));

function assertEqual(actual, expected, message) {
  if (actual !== expected) {
    throw new Error(message + " (expected " + expected + ", got " + actual + ")");
  }
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function readText(relativePath) {
  return fso.OpenTextFile(fso.BuildPath(repositoryRoot, relativePath), 1).ReadAll();
}

function readBinary(relativePath) {
  var stream = new ActiveXObject("ADODB.Stream");
  stream.Type = 1;
  stream.Open();
  stream.LoadFromFile(fso.BuildPath(repositoryRoot, relativePath));
  var bytes = new VBArray(stream.Read()).toArray();
  stream.Close();
  return bytes;
}

function byteAt(bytes, index) {
  return bytes[index] & 255;
}

try {
  var manifest = new Function("return (" + readText("assets\\avatars\\manifest.json") + ");")();
  var expectedRoles = {
    manava: {
      label: "M\u0101nava",
      alt: "M\u0101nava: four colored facets framing a small diamond-shaped aperture."
    },
    sutra: {
      label: "Sūtra",
      alt: "Sūtra: a continuous teal thread weaving through four colored nodes."
    },
    dharma: {
      label: "Dharma",
      alt: "Dharma: mirrored colored hexagons balanced around a central diamond and axis."
    },
    karma: {
      label: "Karma",
      alt: "Karma: four ascending colored steps linked by a rising teal path."
    },
    vidya: {
      label: "Vidyā",
      alt: "Vidyā: a teal magnifying glass and evidence diamonds above an open book."
    },
    raksha: {
      label: "Raksha",
      alt: "Raksha: a teal shield around a small checkmark diamond with four colored facets."
    },
    lekha: {
      label: "Lekha",
      alt: "Lekha: an open geometric notebook with a teal connecting line through its pages."
    }
  };
  var roleKeys = [];
  var role;
  for (role in manifest.roles) {
    if (manifest.roles.hasOwnProperty(role)) {
      roleKeys.push(role);
    }
  }
  assertEqual(roleKeys.sort().join(","), "dharma,karma,lekha,manava,raksha,sutra,vidya", "The manifest should contain exactly the seven adopted roles");

  for (role in expectedRoles) {
    if (expectedRoles.hasOwnProperty(role)) {
      var entry = manifest.roles[role];
      var expectedAsset = "assets/avatars/" + role + ".png";
      assertEqual(entry.label, expectedRoles[role].label, role + " should have the approved display label");
      assertEqual(entry.asset, expectedAsset, role + " should use its stable role-based asset path");
      assertEqual(entry.alt, expectedRoles[role].alt, role + " should have useful descriptive alt text");
      assert(entry.description && entry.description.length > 20, role + " should have a concise role description");

      var bytes = readBinary(expectedAsset);
      assert(bytes.length >= 33, role + " PNG should contain a complete image header");
      var pngSignature = [137, 80, 78, 71, 13, 10, 26, 10];
      var signatureIndex;
      for (signatureIndex = 0; signatureIndex < pngSignature.length; signatureIndex += 1) {
        assertEqual(byteAt(bytes, signatureIndex), pngSignature[signatureIndex], role + " PNG should have the PNG signature");
      }
      assertEqual(String.fromCharCode(byteAt(bytes, 12), byteAt(bytes, 13), byteAt(bytes, 14), byteAt(bytes, 15)),
        "IHDR", role + " PNG should begin with the IHDR chunk");
      var width = byteAt(bytes, 16) * 16777216 + byteAt(bytes, 17) * 65536 +
        byteAt(bytes, 18) * 256 + byteAt(bytes, 19);
      var height = byteAt(bytes, 20) * 16777216 + byteAt(bytes, 21) * 65536 +
        byteAt(bytes, 22) * 256 + byteAt(bytes, 23);
      assertEqual(width, 512, role + " PNG should be 512 pixels wide");
      assertEqual(height, 512, role + " PNG should be 512 pixels high");
    }
  }

  WScript.Echo("Role avatar mapping and PNG asset tests passed.");
} catch (error) {
  WScript.Echo("Role avatar mapping and PNG asset tests failed: " + error.message);
  WScript.Quit(1);
}
