/** Keep existing bookmarks, campaign links and PHP endpoint URLs working. */
export default {
  async rewrites() {
    return [
      { source: "/index.html", destination: "/" },
      { source: "/api/enquiry.php", destination: "/api/enquiry" },
    ];
  },
};
