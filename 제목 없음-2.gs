function doGet() {
  return HtmlService.createHtmlOutputFromFile('index');
}

function checkName(name) {
  const correctName = "한희돈";
  const appleMusicId = "@gaysex";
  const profileUrl = "https://music.apple.com/profile/gaysex";

  if (name === correctName) {
    return {
      success: true,
      id: appleMusicId,
      link: profileUrl
    };
  } else {
    return {
      success: false
    };
  }
}
