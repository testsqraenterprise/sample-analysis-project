// New file added on test/branch to trigger SonarCloud PR analysis.
// Contains a deliberate code smell for testing purposes.

function greet(name) {
  var message = "hello";        // 'var' + unused-ish reassignment style
  if (name == null) {           // '==' instead of '==='
    return message;
  }
  return message + " " + name;
}

module.exports = { greet };