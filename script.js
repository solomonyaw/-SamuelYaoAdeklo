// Hover effects, in the order of the data-hover attributes in index.html
const isScrolled = () => window.scrollY > 100;
const hovers = [
  [(e) => {
                          e.currentTarget.style.background = isScrolled() ? "linear-gradient(135deg, #C9A961 0%, #B8941F 100%)" : "rgba(255, 255, 255, 0.2)";
                          e.currentTarget.style.color = "white";
                        }, (e) => {
                          e.currentTarget.style.background = "none";
                          e.currentTarget.style.color = "";
                        }],
  [(e) => {
                          e.currentTarget.style.background = isScrolled() ? "linear-gradient(135deg, #C9A961 0%, #B8941F 100%)" : "rgba(255, 255, 255, 0.2)";
                          e.currentTarget.style.color = "white";
                        }, (e) => {
                          e.currentTarget.style.background = "none";
                          e.currentTarget.style.color = "";
                        }],
  [(e) => {
                          e.currentTarget.style.background = isScrolled() ? "linear-gradient(135deg, #C9A961 0%, #B8941F 100%)" : "rgba(255, 255, 255, 0.2)";
                          e.currentTarget.style.color = "white";
                        }, (e) => {
                          e.currentTarget.style.background = "none";
                          e.currentTarget.style.color = "";
                        }],
  [(e) => {
                          e.currentTarget.style.background = isScrolled() ? "linear-gradient(135deg, #C9A961 0%, #B8941F 100%)" : "rgba(255, 255, 255, 0.2)";
                          e.currentTarget.style.color = "white";
                        }, (e) => {
                          e.currentTarget.style.background = "none";
                          e.currentTarget.style.color = "";
                        }],
  [(e) => {
                          e.currentTarget.style.background = isScrolled() ? "linear-gradient(135deg, #C9A961 0%, #B8941F 100%)" : "rgba(255, 255, 255, 0.2)";
                          e.currentTarget.style.color = "white";
                        }, (e) => {
                          e.currentTarget.style.background = "none";
                          e.currentTarget.style.color = "";
                        }],
  [(e) => {
                          e.currentTarget.style.background = isScrolled() ? "linear-gradient(135deg, #C9A961 0%, #B8941F 100%)" : "rgba(255, 255, 255, 0.2)";
                          e.currentTarget.style.color = "white";
                        }, (e) => {
                          e.currentTarget.style.background = "none";
                          e.currentTarget.style.color = "";
                        }],
  [(e) => {
                          e.currentTarget.style.background = isScrolled() ? "linear-gradient(135deg, #C9A961 0%, #B8941F 100%)" : "rgba(255, 255, 255, 0.2)";
                          e.currentTarget.style.color = "white";
                        }, (e) => {
                          e.currentTarget.style.background = "none";
                          e.currentTarget.style.color = "";
                        }],
  [(e) => e.currentTarget.style.opacity = "1", (e) => e.currentTarget.style.opacity = "0.8"],
  [(e) => e.currentTarget.style.transform = "scale(1.05)", (e) => e.currentTarget.style.transform = "scale(1)"],
  [(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow = "0 20px 60px rgba(201, 169, 97, 0.2)";
                }, (e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 10px 40px rgba(0, 0, 0, 0.1)";
                }],
  [(e) => e.currentTarget.style.transform = "scale(1.05)", (e) => e.currentTarget.style.transform = "scale(1)"],
  [(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow = "0 20px 60px rgba(201, 169, 97, 0.2)";
                }, (e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 10px 40px rgba(0, 0, 0, 0.1)";
                }],
  [(e) => e.currentTarget.style.transform = "scale(1.05)", (e) => e.currentTarget.style.transform = "scale(1)"],
  [(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow = "0 20px 60px rgba(201, 169, 97, 0.2)";
                }, (e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 10px 40px rgba(0, 0, 0, 0.1)";
                }],
  [(e) => e.currentTarget.style.transform = "scale(1.05)", (e) => e.currentTarget.style.transform = "scale(1)"],
  [(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow = "0 20px 60px rgba(201, 169, 97, 0.2)";
                }, (e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 10px 40px rgba(0, 0, 0, 0.1)";
                }],
  [(e) => e.currentTarget.style.transform = "scale(1.05)", (e) => e.currentTarget.style.transform = "scale(1)"],
  [(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow = "0 20px 60px rgba(201, 169, 97, 0.2)";
                }, (e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 10px 40px rgba(0, 0, 0, 0.1)";
                }],
  [(e) => e.currentTarget.style.transform = "scale(1.05)", (e) => e.currentTarget.style.transform = "scale(1)"],
  [(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow = "0 20px 60px rgba(201, 169, 97, 0.2)";
                }, (e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 10px 40px rgba(0, 0, 0, 0.1)";
                }],
  [(e) => {
                        e.currentTarget.style.transform = "scale(0.98)";
                        const img = e.currentTarget.querySelector("img");
                        if (img) img.style.transform = "scale(1.05)";
                      }, (e) => {
                        e.currentTarget.style.transform = "scale(1)";
                        const img = e.currentTarget.querySelector("img");
                        if (img) img.style.transform = "scale(1)";
                      }],
  [(e) => {
                        e.currentTarget.style.transform = "scale(0.98)";
                        const img = e.currentTarget.querySelector("img");
                        if (img) img.style.transform = "scale(1.05)";
                      }, (e) => {
                        e.currentTarget.style.transform = "scale(1)";
                        const img = e.currentTarget.querySelector("img");
                        if (img) img.style.transform = "scale(1)";
                      }],
  [(e) => {
                        e.currentTarget.style.transform = "scale(0.98)";
                        const img = e.currentTarget.querySelector("img");
                        if (img) img.style.transform = "scale(1.05)";
                      }, (e) => {
                        e.currentTarget.style.transform = "scale(1)";
                        const img = e.currentTarget.querySelector("img");
                        if (img) img.style.transform = "scale(1)";
                      }],
  [(e) => {
                        e.currentTarget.style.transform = "translateY(-2px)";
                        e.currentTarget.style.boxShadow = "0 6px 16px rgba(255, 0, 0, 0.4)";
                      }, (e) => {
                        e.currentTarget.style.transform = "translateY(0)";
                        e.currentTarget.style.boxShadow = "0 4px 12px rgba(255, 0, 0, 0.3)";
                      }],
  [(e) => {
                        e.currentTarget.style.transform = "translateY(-2px)";
                        e.currentTarget.style.boxShadow = "0 6px 16px rgba(201, 169, 97, 0.4)";
                      }, (e) => {
                        e.currentTarget.style.transform = "translateY(0)";
                        e.currentTarget.style.boxShadow = "0 4px 12px rgba(201, 169, 97, 0.3)";
                      }],
  [(e) => {
                  e.currentTarget.style.background = "linear-gradient(135deg, #C9A961 0%, #B8941F 100%)";
                  e.currentTarget.style.color = "white";
                  e.currentTarget.style.transform = "translateY(-12px) scale(1.02)";
                  e.currentTarget.style.boxShadow = "0 20px 60px rgba(201, 169, 97, 0.3)";
                }, (e) => {
                  e.currentTarget.style.background = "white";
                  e.currentTarget.style.color = "var(--soft-black)";
                  e.currentTarget.style.transform = "translateY(0) scale(1)";
                  e.currentTarget.style.boxShadow = "0 10px 40px rgba(0, 0, 0, 0.08)";
                }],
  [(e) => {
                  e.currentTarget.style.background = "linear-gradient(135deg, #C9A961 0%, #B8941F 100%)";
                  e.currentTarget.style.color = "white";
                  e.currentTarget.style.transform = "translateY(-12px) scale(1.02)";
                  e.currentTarget.style.boxShadow = "0 20px 60px rgba(201, 169, 97, 0.3)";
                }, (e) => {
                  e.currentTarget.style.background = "white";
                  e.currentTarget.style.color = "var(--soft-black)";
                  e.currentTarget.style.transform = "translateY(0) scale(1)";
                  e.currentTarget.style.boxShadow = "0 10px 40px rgba(0, 0, 0, 0.08)";
                }],
  [(e) => {
                  e.currentTarget.style.background = "linear-gradient(135deg, #C9A961 0%, #B8941F 100%)";
                  e.currentTarget.style.color = "white";
                  e.currentTarget.style.transform = "translateY(-12px) scale(1.02)";
                  e.currentTarget.style.boxShadow = "0 20px 60px rgba(201, 169, 97, 0.3)";
                }, (e) => {
                  e.currentTarget.style.background = "white";
                  e.currentTarget.style.color = "var(--soft-black)";
                  e.currentTarget.style.transform = "translateY(0) scale(1)";
                  e.currentTarget.style.boxShadow = "0 10px 40px rgba(0, 0, 0, 0.08)";
                }],
  [(e) => {
                  e.currentTarget.style.background = "linear-gradient(135deg, #C9A961 0%, #B8941F 100%)";
                  e.currentTarget.style.color = "white";
                  e.currentTarget.style.transform = "translateY(-12px) scale(1.02)";
                  e.currentTarget.style.boxShadow = "0 20px 60px rgba(201, 169, 97, 0.3)";
                }, (e) => {
                  e.currentTarget.style.background = "white";
                  e.currentTarget.style.color = "var(--soft-black)";
                  e.currentTarget.style.transform = "translateY(0) scale(1)";
                  e.currentTarget.style.boxShadow = "0 10px 40px rgba(0, 0, 0, 0.08)";
                }],
  [(e) => {
                  e.currentTarget.style.background = "linear-gradient(135deg, #C9A961 0%, #B8941F 100%)";
                  e.currentTarget.style.color = "white";
                  e.currentTarget.style.transform = "translateY(-12px) scale(1.02)";
                  e.currentTarget.style.boxShadow = "0 20px 60px rgba(201, 169, 97, 0.3)";
                }, (e) => {
                  e.currentTarget.style.background = "white";
                  e.currentTarget.style.color = "var(--soft-black)";
                  e.currentTarget.style.transform = "translateY(0) scale(1)";
                  e.currentTarget.style.boxShadow = "0 10px 40px rgba(0, 0, 0, 0.08)";
                }],
  [(e) => {
                      e.currentTarget.style.transform = "scale(0.98)";
                      const img = e.currentTarget.querySelector("img");
                      if (img) img.style.transform = "scale(1.05)";
                    }, (e) => {
                      e.currentTarget.style.transform = "scale(1)";
                      const img = e.currentTarget.querySelector("img");
                      if (img) img.style.transform = "scale(1)";
                    }],
  [(e) => {
                      e.currentTarget.style.transform = "scale(0.98)";
                      const img = e.currentTarget.querySelector("img");
                      if (img) img.style.transform = "scale(1.05)";
                    }, (e) => {
                      e.currentTarget.style.transform = "scale(1)";
                      const img = e.currentTarget.querySelector("img");
                      if (img) img.style.transform = "scale(1)";
                    }],
  [(e) => {
                      e.currentTarget.style.transform = "scale(0.98)";
                      const img = e.currentTarget.querySelector("img");
                      if (img) img.style.transform = "scale(1.05)";
                    }, (e) => {
                      e.currentTarget.style.transform = "scale(1)";
                      const img = e.currentTarget.querySelector("img");
                      if (img) img.style.transform = "scale(1)";
                    }],
  [(e) => {
                      e.currentTarget.style.transform = "scale(0.98)";
                      const img = e.currentTarget.querySelector("img");
                      if (img) img.style.transform = "scale(1.05)";
                    }, (e) => {
                      e.currentTarget.style.transform = "scale(1)";
                      const img = e.currentTarget.querySelector("img");
                      if (img) img.style.transform = "scale(1)";
                    }],
  [(e) => {
                      e.currentTarget.style.transform = "scale(0.98)";
                      const img = e.currentTarget.querySelector("img");
                      if (img) img.style.transform = "scale(1.05)";
                    }, (e) => {
                      e.currentTarget.style.transform = "scale(1)";
                      const img = e.currentTarget.querySelector("img");
                      if (img) img.style.transform = "scale(1)";
                    }],
  [(e) => {
                      e.currentTarget.style.transform = "scale(0.98)";
                      const img = e.currentTarget.querySelector("img");
                      if (img) img.style.transform = "scale(1.05)";
                    }, (e) => {
                      e.currentTarget.style.transform = "scale(1)";
                      const img = e.currentTarget.querySelector("img");
                      if (img) img.style.transform = "scale(1)";
                    }],
  [(e) => {
                      e.currentTarget.style.transform = "scale(0.98)";
                      const img = e.currentTarget.querySelector("img");
                      if (img) img.style.transform = "scale(1.05)";
                    }, (e) => {
                      e.currentTarget.style.transform = "scale(1)";
                      const img = e.currentTarget.querySelector("img");
                      if (img) img.style.transform = "scale(1)";
                    }],
  [(e) => {
                      e.currentTarget.style.transform = "scale(0.98)";
                      const img = e.currentTarget.querySelector("img");
                      if (img) img.style.transform = "scale(1.05)";
                    }, (e) => {
                      e.currentTarget.style.transform = "scale(1)";
                      const img = e.currentTarget.querySelector("img");
                      if (img) img.style.transform = "scale(1)";
                    }],
  [(e) => {
                      e.currentTarget.style.transform = "scale(0.98)";
                      const img = e.currentTarget.querySelector("img");
                      if (img) img.style.transform = "scale(1.05)";
                    }, (e) => {
                      e.currentTarget.style.transform = "scale(1)";
                      const img = e.currentTarget.querySelector("img");
                      if (img) img.style.transform = "scale(1)";
                    }],
  [(e) => {
                      e.currentTarget.style.transform = "scale(0.98)";
                      const img = e.currentTarget.querySelector("img");
                      if (img) img.style.transform = "scale(1.05)";
                    }, (e) => {
                      e.currentTarget.style.transform = "scale(1)";
                      const img = e.currentTarget.querySelector("img");
                      if (img) img.style.transform = "scale(1)";
                    }],
  [(e) => {
              e.currentTarget.style.transform = "translateY(-5px) scale(1.05)";
              e.currentTarget.style.boxShadow = "0 15px 40px rgba(201, 169, 97, 0.4)";
            }, (e) => {
              e.currentTarget.style.transform = "translateY(0) scale(1)";
              e.currentTarget.style.boxShadow = "0 10px 30px rgba(201, 169, 97, 0.3)";
            }],
  [(e) => {
                    e.currentTarget.style.transform = "translateY(-5px) scale(1.05)";
                    e.currentTarget.style.boxShadow = "0 15px 40px rgba(76, 175, 80, 0.4)";
                  }, (e) => {
                    e.currentTarget.style.transform = "translateY(0) scale(1)";
                    e.currentTarget.style.boxShadow = "0 10px 30px rgba(76, 175, 80, 0.3)";
                  }],
  [(e) => {
              e.currentTarget.style.background = "#B8941F";
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.boxShadow = "0 8px 20px rgba(212, 175, 55, 0.5)";
            }, (e) => {
              e.currentTarget.style.background = "var(--gold)";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 5px 15px rgba(212, 175, 55, 0.3)";
            }]
];
document.querySelectorAll("[data-hover]").forEach((el) => {
  const [over, out] = hovers[el.dataset.hover];
  if (over) el.addEventListener("mouseenter", () => over({ currentTarget: el }));
  if (out) el.addEventListener("mouseleave", () => out({ currentTarget: el }));
});

// Navigation bar
const nav = document.querySelector("nav");
const menu = document.getElementById("mobile-menu");
const menuButton = document.getElementById("menu-button");
const updateNav = () => nav.classList.toggle("scrolled", isScrolled());

menuButton.addEventListener("click", () => {
  menu.hidden = !menu.hidden;
  menuButton.textContent = menu.hidden ? "☰" : "✕";
});

document.querySelectorAll("[data-scroll]").forEach((el) => {
  el.addEventListener("click", () => {
    document.getElementById(el.dataset.scroll)?.scrollIntoView({ behavior: "smooth" });
    menu.hidden = true;
    menuButton.textContent = "☰";
  });
});

// Reveal sections as they scroll into view
const reveal = () => {
  document.querySelectorAll(".scroll-reveal").forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight - 150) el.classList.add("active");
  });
};
window.addEventListener("scroll", () => { updateNav(); reveal(); });
updateNav();
reveal();

// Lightbox
const lightbox = document.getElementById("lightbox");
document.querySelectorAll("[data-lightbox]").forEach((el) => {
  el.addEventListener("click", () => {
    const img = el.matches("img") ? el : el.querySelector("img");
    if (!img) return;
    lightbox.querySelector("img").src = img.src;
    lightbox.hidden = false;
  });
});
lightbox.addEventListener("click", () => (lightbox.hidden = true));

// Virtual candles
const candleButton = document.getElementById("light-candle");
const candles = candleButton.nextElementSibling;
const thanks = document.createElement("p");
thanks.className = "thanks";
thanks.textContent = "Thank you for honoring his memory";
candleButton.addEventListener("click", () => {
  const candle = document.createElement("div");
  candle.className = "candle";
  candle.textContent = "🕯️";
  candles.append(candle, thanks);
});
