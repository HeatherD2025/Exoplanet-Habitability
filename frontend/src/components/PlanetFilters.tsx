import { useState } from "react";
import { Row, Col, Button, Form, Collapse } from "react-bootstrap";
import "../App.css";


export interface FilterState {
  minScore: number | null;
  maxScore: number | null;
  hideIncomplete: boolean;
  requireAtmosphere: boolean;
  climateZone: "all" | "arctic" | "temperate" | "tropical";
}

interface PlanetFiltersProps {
  onFilterChange: (filters: FilterState) => void;
}

const initialFilters: FilterState = {
  minScore: 0.0,
  maxScore: null,
  hideIncomplete: false,
  requireAtmosphere: false,
  climateZone: "all",
};

export default function PlanetFilters({ onFilterChange }: PlanetFiltersProps) {
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [open, setOpen] = useState(false);
  const [activeLifestyle, setActiveLifestyle] = useState<string | null>(null);

  
  const updateFilters = (
    newFilters: Partial<FilterState>,
    lifestyleKey: string | null = null,
  ) => {
    const updated = { ...filters, ...newFilters };
    setFilters(updated);
    setActiveLifestyle(lifestyleKey);
    onFilterChange(updated);
  };
  

  const applyLifestyle = (type: string) => {
    if (activeLifestyle === type) {
      updateFilters(initialFilters, null);
      return;
    }
    

    switch (type) {
      case "move-in-ready":
        updateFilters(
          {
            minScore: 0.75,
            maxScore: null,
            hideIncomplete: true,
            requireAtmosphere: true,
            climateZone: "all",
          },
          "move-in-ready",
        );
        break;
      case "paradise":
        updateFilters(
          {
            minScore: 0.5,
            maxScore: null,
            hideIncomplete: false,
            requireAtmosphere: true,
            climateZone: "tropical",
          },
          "paradise",
        );
        break;
      case "arctic":
        updateFilters(
          {
            minScore: 0.5,
            maxScore: null,
            hideIncomplete: false,
            requireAtmosphere: true,
            climateZone: "arctic",
          },
          "arctic",
        );
        break;
      case "fixer":
        updateFilters(
          {
            minScore: 0.0,
            maxScore: 0.49,
            hideIncomplete: false,
            requireAtmosphere: false,
            climateZone: "all",
          },
          "fixer",
        );
        break;
      default:
        updateFilters(initialFilters, null);
    }
  };

  return (
    <div className="rounded-3 shadow-sm bg-dark border m-2 mx-auto">
      <header className="mt-2 text-center filter-header-section">
        <h2 className="tracking-tight text-light p-3">
          Available Interstellar Listings
        </h2>
        <p className="text-small text-light mb-4 secondary-header-text">
          Premium planetary sectors calculated via telemetry analysis. Adjust
          custom options below.
        </p>
      </header>

      <span className="browse-lifestyles-span text-secondary text-light text-uppercase small tracking-wider p-4 me-2">
        Browse Lifestyles:
      </span>

      <div className="d-flex flex-wrap my-3 lifestyle-buttons-container">
        <div className="lifestyle-buttons-container d-flex flex-wrap gap-2">
          <Button
            variant={
              activeLifestyle === "move-in-ready"
                ? "success"
                : "outline-success"
            }
            onClick={() => {
              applyLifestyle("move-in-ready");
            }}
            className="rounded-pill px-3 btn-sm fw-semibold text-dark"
            style={{ backgroundColor: "#beebc4" }}
          >
            Move-In Ready
          </Button>
          <Button
            variant={
              activeLifestyle === "paradise" ? "danger" : "outline-danger"
            }
            onClick={() => applyLifestyle("paradise")}
            className="rounded-pill px-3 btn-sm fw-semibold text-dark"
            style={{ backgroundColor: "#edd0cd" }}
          >
            Solar Paradise
          </Button>
          <Button
            variant={
              activeLifestyle === "arctic" ? "primary" : "outline-primary"
            }
            onClick={() => applyLifestyle("arctic")}
            className="rounded-pill px-3 btn-sm fw-semibold text-dark"
            style={{ backgroundColor: "#a4bbf1" }}
          >
            Arctic Wonderland
          </Button>
          <Button
            variant={
              activeLifestyle === "fixer" ? "warning" : "outline-warning"
            }
            onClick={() => applyLifestyle("fixer")}
            className="rounded-pill px-3 btn-sm fw-semibold text-dark"
            style={{ backgroundColor: "#efe1b7" }}
          >
            Fixer-Upper (As-Is)
          </Button>
        </div>
      </div>

      <Button
        variant="link"
        onClick={() => setOpen(!open)}
        aria-controls="advanced-search-panel"
        aria-expanded={open}
        className="advanced-search-dropdown-button text-secondary text-light text-uppercase small tracking-wider px-4 me-2"
      >
        {open ? "Hide Advanced Options ▴" : "Configure Custom Amenities ▾"}
      </Button>

      <Collapse in={open}>
        <div id="advanced-search-panel">
          <hr className="opacity-25" />
          <Row className=" pb-3 advanced-search-row mx-3 mb-2">
            <Col xs={12} md={4}>
              <Form.Group style={{ color: "white" }}>
                <Form.Label className="text-secondary small mb-1 text-light">
                  Minimum Neighborhood Grade:{" "}
                  <span className="text-light">
                    {((filters.minScore ?? 0) * 100).toFixed(0)}% Match
                  </span>
                </Form.Label>
                <Form.Range
                  min="0"
                  max="1"
                  step="0.05"
                  value={filters.minScore ?? 0}
                  onChange={(e) =>
                    updateFilters(
                      { minScore: parseFloat(e.target.value),
                        maxScore: null,
                      },
                      null,
                    )
                  }
                />
              </Form.Group>
            </Col>

            <Col xs={12} sm={6} md={4}>
              <Form.Group>
                <Form.Label className="text-secondary text-light small mb-1">
                  Climate Comfort Zone
                </Form.Label>
                <Form.Select
                  size="sm"
                  value={filters.climateZone}
                  onChange={(e) =>
                    updateFilters(
                      {
                        climateZone: e.target.value as
                          | "all"
                          | "arctic"
                          | "temperate"
                          | "tropical",
                      },
                      null,
                    )
                  }
                >
                  <option value="all">All Ecosystems</option>
                  <option value="temperate">
                    Temperate (Goldilocks Range)
                  </option>
                  <option value="tropical">Tropical (High Stellar Flux)</option>
                  <option value="arctic">Deep Freeze (Sub-Zero Winters)</option>
                </Form.Select>
              </Form.Group>
            </Col>

            <Col
              xs={12}
              sm={6}
              md={4}
              className="d-flex flex-column justify-content-end gap-2 pb-1"
            >
              <Form.Check
                type="switch"
                id="atmosphere-switch"
                label="Air Conditioning (Retained Atmosphere)"
                className="small text-secondary text-light"
                checked={filters.requireAtmosphere}
                onChange={(e) =>
                  updateFilters({ requireAtmosphere: e.target.checked }, null)
                }
              />
              <Form.Check
                type="switch"
                id="incomplete-switch"
                label="Verified Inspection Records Only"
                className="small text-secondary text-light"
                checked={filters.hideIncomplete}
                onChange={(e) =>
                  updateFilters({ hideIncomplete: e.target.checked }, null)
                }
              />
            </Col>
          </Row>
        </div>
      </Collapse>
    </div>
  );
}
